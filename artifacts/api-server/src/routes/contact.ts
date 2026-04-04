import { Router } from "express";
import { db } from "@workspace/db";
import { contactSubmissionsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { name, phone, email, message, service } = parsed.data;

  const [submission] = await db
    .insert(contactSubmissionsTable)
    .values({ name, phone, email: email ?? null, message, service: service ?? null })
    .returning();

  res.status(201).json({
    id: submission.id,
    name: submission.name,
    phone: submission.phone,
    email: submission.email ?? null,
    message: submission.message,
    service: submission.service ?? null,
    createdAt: submission.createdAt.toISOString(),
  });
});

router.get("/", async (_req, res) => {
  const submissions = await db
    .select()
    .from(contactSubmissionsTable)
    .orderBy(contactSubmissionsTable.createdAt);

  res.json(
    submissions.map((s) => ({
      id: s.id,
      name: s.name,
      phone: s.phone,
      email: s.email ?? null,
      message: s.message,
      service: s.service ?? null,
      createdAt: s.createdAt.toISOString(),
    }))
  );
});

export default router;
