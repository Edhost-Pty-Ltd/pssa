import type { Response } from "express";
import { prisma } from "./prisma.js";

/**
 * Launch hardening for private storage:
 * - Files live only under backend/storage/private (never express.static)
 * - JSON never returns storagePath / public URLs
 * - Every download/stream is audited
 * - Responses are non-cacheable
 */

/** ASCII fallback + RFC 5987 filename* so non-ASCII names (—, é, emoji) do not 500. */
function contentDispositionHeader(disposition: "inline" | "attachment", filename: string) {
  const cleaned = filename.replace(/["\r\n]/g, "").replace(/[/\\]/g, "_");
  const ascii =
    cleaned
      .replace(/[^\x20-\x7E]/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_+|_+$/g, "") || "download";
  const encoded = encodeURIComponent(cleaned).replace(/['()]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
  return `${disposition}; filename="${ascii}"; filename*=UTF-8''${encoded}`;
}

export function applyPrivateFileHeaders(
  res: Response,
  input: { contentType?: string; filename?: string; disposition?: "inline" | "attachment" },
) {
  res.setHeader("Cache-Control", "private, no-store, no-cache, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (input.contentType) res.setHeader("Content-Type", input.contentType);
  if (input.filename) {
    const disposition = input.disposition ?? "inline";
    res.setHeader("Content-Disposition", contentDispositionHeader(disposition, input.filename));
  }
}

export async function logPrivateFileAccess(input: {
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  reason?: string;
}) {
  await prisma.auditLog.create({
    data: {
      actorId: input.actorId,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      reason: input.reason ?? "private file access",
    },
  });
}
