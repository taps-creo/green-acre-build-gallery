import { z } from "zod";

export const OWNER_NOTIFICATION_EMAIL = "info@greenacredesigns.co.za";
export const PRIVACY_VERSION = "2026-10-28";

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(100).optional().default(""),
  email: z.string().trim().email().max(255),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[+()\d\s-]+$/),
  type: z.string().trim().min(1).max(120),
  budget: z.string().trim().min(1).max(60),
  timeline: z.string().trim().min(1).max(60),
  description: z.string().trim().min(10).max(2000),
  privacyAcknowledged: z.literal(true),
  website: z.string().max(0).optional().default(""),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
