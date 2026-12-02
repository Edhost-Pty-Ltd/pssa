import type { Request } from "express";

/**
 * Absolute URL for a path under /api, based on the request the client used
 * to reach this server (respects X-Forwarded-* when trust proxy is on).
 * Needed so <video>/<iframe>/href work when the frontend is on another origin.
 */
export function publicApiUrl(req: Request, apiPath: string): string {
  const path = apiPath.startsWith("/") ? apiPath : `/${apiPath}`;
  const normalized = path.startsWith("/api/") || path === "/api" ? path : `/api${path}`;

  const host = String(req.get("x-forwarded-host") || req.get("host") || "").split(",")[0]?.trim();
  if (!host) return normalized;

  const proto = String(req.get("x-forwarded-proto") || req.protocol || "http")
    .split(",")[0]
    ?.trim() || "http";

  return `${proto}://${host}${normalized}`;
}
