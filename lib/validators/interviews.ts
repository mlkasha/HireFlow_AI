import { z } from "zod";

export const interviewStatusQuerySchema = z.enum([
  "pending",
  "approved",
  "rejected",
]);

const isoDateTimeStringSchema = z
  .string()
  .trim()
  .min(1)
  .refine(
    (value) =>
      /^\d{4}-\d{2}-\d{2}(?:T|\s)\d{2}:\d{2}/.test(value) &&
      !Number.isNaN(Date.parse(value)),
    { message: "Invalid ISO datetime string" },
  )
  .transform((value) => new Date(value).toISOString());

const httpUrlStringSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Invalid HTTP or HTTPS URL" },
  );

export const updateInterviewBodySchema = z
  .object({
    slot: isoDateTimeStringSchema.nullable().optional(),
    subject: z.string().trim().min(1).max(200).optional(),
    draft: z.string().trim().min(1).max(5000).optional(),
  })
  .refine(
    (data) =>
      data.slot !== undefined ||
      data.subject !== undefined ||
      data.draft !== undefined,
    { message: "At least one field must be provided" },
  );

export const approveInterviewBodySchema = z.object({
  slot: isoDateTimeStringSchema.optional(),
  subject: z.string().trim().min(1).max(200).optional(),
  draft: z.string().trim().min(1).max(5000).optional(),
  duration_minutes: z.number().int().min(15).max(180).optional().default(45),
  meet_url: httpUrlStringSchema.nullable().optional(),
});

export type InterviewStatusQuery = z.infer<typeof interviewStatusQuerySchema>;
export type UpdateInterviewBody = z.infer<typeof updateInterviewBodySchema>;
export type ApproveInterviewBody = z.infer<typeof approveInterviewBodySchema>;
