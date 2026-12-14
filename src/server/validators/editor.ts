import { z } from "zod";

const looseBlockSchema = z
  .object({
    id: z.string().min(1),
    type: z.string().min(1),
    kind: z.string().optional(),
    enabled: z.boolean().optional().default(true),
  })
  .passthrough();

const looseSocialSchema = z
  .object({
    id: z.string().min(1),
    label: z.string().optional(),
    url: z.string().max(1000).optional().default(""),
    enabled: z.boolean().optional().default(false),
  })
  .passthrough();

export const pageConfigPayloadSchema = z
  .object({
    schemaVersion: z.number().int().positive().optional(),
    headerBio: z.record(z.string(), z.unknown()).optional(),
    announcement: z.record(z.string(), z.unknown()).optional(),
    blocks: z.array(looseBlockSchema).max(200).optional(),
    socials: z.array(looseSocialSchema).max(50).optional(),
    selectedTheme: z.string().min(1).optional(),
    qrSettings: z.record(z.string(), z.unknown()).optional(),
  })
  .passthrough();

export const saveEditorPageSchema = z.object({
  pageConfig: pageConfigPayloadSchema,
  mode: z.enum(["draft", "publish"]).optional().default("publish"),
  note: z.string().trim().max(240).optional(),
});

export const rollbackPageSchema = z.object({
  versionId: z.string().uuid("Valid versionId is required."),
  reason: z
    .string()
    .trim()
    .min(2, "Rollback reason is required.")
    .max(240),
});

export type SaveEditorPageInput = z.infer<typeof saveEditorPageSchema>;
export type RollbackPageInput = z.infer<typeof rollbackPageSchema>;
