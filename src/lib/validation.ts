import { z } from "zod";

/** Request payload validation for every route handler that accepts a body. */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const emailSchema = z
  .string()
  .trim()
  .min(5, "Enter an email address.")
  .max(200, "That email is too long.")
  .regex(emailPattern, "That email doesn't look right.")
  .transform((value) => value.toLowerCase());

export const checkoutSchema = z.object({
  slugs: z
    .array(z.string().trim().min(1).max(120))
    .min(1, "Add something to the order first.")
    .max(5, "Checkout is limited to 5 works at a time. Email for larger orders."),
});

export const INQUIRY_TYPES = [
  "purchase",
  "commission",
  "studio-visit",
  "press",
  "other",
] as const;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Tell me your name.").max(120),
  email: emailSchema,
  type: z.enum(INQUIRY_TYPES).default("other"),
  message: z
    .string()
    .trim()
    .min(12, "A sentence or two is plenty — just not one word.")
    .max(4000, "Please keep it under 4000 characters."),
  artworkSlug: z.string().trim().max(120).optional(),
  /** Hidden field: real people leave it empty. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export const sessionSchema = z.object({
  idToken: z.string().trim().min(20).max(4096),
});

/** First validation error message, or null when the value is valid. */
export function firstIssue(error: z.ZodError): string {
  const issue = error.issues[0];
  return issue?.message ?? "That didn't look right.";
}

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  purchase: "Purchase question",
  commission: "Commission",
  "studio-visit": "Studio visit",
  press: "Press / exhibition",
  other: "Something else",
};
