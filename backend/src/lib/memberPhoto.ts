import { createReadStream, existsSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import type { Request, Response } from "express";
import sharp from "sharp";
import { badRequest, notFound } from "./http.js";
import { publicApiUrl } from "./publicApiUrl.js";
import { privateFilePath, removePrivateFile } from "./uploads.js";

const PHOTO_MAX_EDGE = 400;

export function memberPublicPhotoUrl(req: Request, memberProfileId: string, photoPath: string | null | undefined) {
  if (!photoPath) return null;
  return publicApiUrl(req, `/api/public/members/${memberProfileId}/photo`);
}

export function memberAdminPhotoUrl(req: Request, memberProfileId: string, photoPath: string | null | undefined) {
  if (!photoPath) return null;
  return publicApiUrl(req, `/api/admin/members/${memberProfileId}/photo`);
}

export function memberSelfPhotoUrl(req: Request, photoPath: string | null | undefined) {
  if (!photoPath) return null;
  return publicApiUrl(req, "/api/member/profile/photo");
}

/** Resize/normalize uploaded profile photo to ~400px JPEG in private storage. */
export async function storeProfilePhoto(file: Express.Multer.File) {
  const storedName = `${randomBytes(16).toString("hex")}.jpg`;
  const dest = privateFilePath(storedName);
  try {
    const buffer = await sharp(file.path)
      .rotate()
      .resize({
        width: PHOTO_MAX_EDGE,
        height: PHOTO_MAX_EDGE,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality: 85, mozjpeg: true })
      .toBuffer();
    await writeFile(dest, buffer);
  } catch {
    await removePrivateFile(path.basename(file.path)).catch(() => {});
    throw badRequest("Could not process that image. Upload a valid JPG, PNG or WebP photo.");
  } finally {
    await removePrivateFile(path.basename(file.path)).catch(() => {});
  }
  return storedName;
}

export function sendProfilePhotoFile(res: Response, photoPath: string) {
  const filePath = privateFilePath(photoPath);
  if (!existsSync(filePath)) throw notFound("Profile photo not found.");
  const ext = path.extname(photoPath).toLowerCase();
  const contentType =
    ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.setHeader("Content-Type", contentType);
  createReadStream(filePath).pipe(res);
}
