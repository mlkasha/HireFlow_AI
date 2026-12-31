import { z } from "zod";

export const uuidSchema = z.uuid();

export const jobStatusSchema = z.enum(["open", "closed"]);

const jobBaseSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().nullable().optional(),
  skills: z.array(z.string().trim().min(1)).min(1).max(30),
  min_exp: z.number().int().min(0).max(50),
  min_score: z.number().int().min(0).max(100),
  status: jobStatusSchema,
});

export const createJobSchema = z.object({
  title: jobBaseSchema.shape.title,
  description: jobBaseSchema.shape.description.default(null),
  skills: jobBaseSchema.shape.skills,
  min_exp: jobBaseSchema.shape.min_exp.optional().default(0),
  min_score: jobBaseSchema.shape.min_score.optional().default(75),
  status: jobBaseSchema.shape.status.optional().default("open"),
});

export const updateJobSchema = jobBaseSchema
  .partial()
  .refine(
    (data) => Object.values(data).some((value) => value !== undefined),
    { message: "At least one field must be provided" },
  );

export const demoSessionSchema = z.object({
  name: z.string().trim().min(2).max(120),
  industry: z.string().trim().nullable().optional(),
  hr_email: z.email(),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
export type DemoSessionInput = z.infer<typeof demoSessionSchema>;
