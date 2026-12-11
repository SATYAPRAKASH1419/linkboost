import { z } from "zod";

const socialLinkSchema = z.object({
  id: z.string(),
  platform: z.enum([
    "instagram",
    "twitter",
    "youtube",
    "tiktok",
    "github",
    "linkedin",
    "spotify",
    "other",
  ]),
  url: z.string().trim().max(500),
  label: z.string().optional(),
});

const storeItemSchema = z.object({
  id: z.string(),
  type: z.enum(["product", "document", "service", "affiliate"]),
  title: z.string().trim().min(1).max(100),
  url: z.string().trim().max(500),
  price: z.string().trim().max(50).optional(),
  description: z.string().trim().max(500).optional(),
});

export const onboardingPayloadSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
  displayName: z.string().trim().max(50).optional().default(""),
  bio: z.string().trim().max(160).optional().default(""),
  category: z.string().trim().max(50).optional().default("General"),
  keywords: z.array(z.string().trim().max(30)).max(10).optional().default([]),
  socialLinks: z.array(socialLinkSchema).max(25).optional().default([]),
  storeItems: z.array(storeItemSchema).max(30).optional().default([]),
});

export type OnboardingPayload = z.infer<typeof onboardingPayloadSchema>;
