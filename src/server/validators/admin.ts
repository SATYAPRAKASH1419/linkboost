import { z } from "zod";

export const planSchema = z.object({
  plan: z.enum(["free", "creator", "pro"]),
});

export const suspendSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(3, "Reason must be at least 3 characters")
    .max(500),
});

export const updateReportSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["open", "resolved", "dismissed"]),
  suspendTarget: z.boolean().optional().default(false),
  suspendReason: z.string().trim().max(500).optional(),
});
