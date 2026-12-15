import { Router } from "express";
import { notFound } from "../lib/http.js";
import { sendProfilePhotoFile } from "../lib/memberPhoto.js";
import { prisma } from "../lib/prisma.js";

/**
 * Public profile photos for the register / live-check UI.
 * Only Active members are served — onboarding photos stay private.
 */
export const publicMemberPhotoRouter = Router();

publicMemberPhotoRouter.get("/members/:id/photo", async (req, res) => {
  const profile = await prisma.memberProfile.findUnique({
    where: { id: String(req.params.id) },
    select: { id: true, memberStatus: true, photoPath: true },
  });
  if (!profile?.photoPath || profile.memberStatus !== "active") {
    throw notFound("Profile photo not found.");
  }
  sendProfilePhotoFile(res, profile.photoPath);
});
