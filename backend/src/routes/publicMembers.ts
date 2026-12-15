import { Router } from "express";
import { z } from "zod";
import { notFound } from "../lib/http.js";
import { publicMemberCertificate, searchPublicMembers } from "../lib/publicRegisterQueries.js";

/**
 * Public member register (/api/search/members).
 * Live status is derived; pending applicants without a certificate are omitted.
 */
export const publicMembersRouter = Router();

const searchSchema = z.object({
  q: z.string().trim().optional(),
  scope: z.string().trim().optional(),
  city: z.string().trim().optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(50).default(20),
});

publicMembersRouter.get("/members", async (req, res) => {
  const { q, scope, city, page, pageSize } = searchSchema.parse(req.query);
  // The register is searchable, not browsable: an empty search returns nobody,
  // so the full member list can't be pulled in one request.
  if (!q && !scope && !city) {
    res.json({ items: [], page, pageSize, total: 0 });
    return;
  }
  res.json(await searchPublicMembers({ q, scope, city, page, pageSize }, req));
});

publicMembersRouter.get("/members/:id", async (req, res) => {
  const certificate = await publicMemberCertificate(String(req.params.id ?? ""), req);
  if (!certificate) throw notFound("Member not found.");
  res.json({ certificate });
});
