import { z } from "zod";

export const candidateStatusSchema = z.enum([
  "uploaded",
  "screening",
  "evaluated",
  "shortlisted",
  "rejected",
]);

const candidateUpdateBaseSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email(),
  status: candidateStatusSchema,
});

export const updateCandidateSchema = candidateUpdateBaseSchema
  .partial()
  .refine(
    (data) => Object.values(data).some((value) => value !== undefined),
    { message: "At least one field must be provided" },
  );

export type UpdateCandidateInput = z.infer<typeof updateCandidateSchema>;
