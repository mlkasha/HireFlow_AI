import { z } from "zod";

export const aiEvaluationOutputSchema = z.object({
  score: z.number().int().min(0).max(100),
  reason: z.string().trim().min(10).max(1000),
  matched: z.array(z.string().trim().min(1)).max(15),
  gaps: z.array(z.string().trim().min(1)).max(15),
  questions: z.array(z.string().trim().min(1)).min(1).max(10),
  recommended: z.boolean(),
});

export const batchScreenBodySchema = z.object({
  candidate_ids: z.array(z.uuid()).min(1).max(5).optional(),
  limit: z.number().int().min(1).max(5).optional().default(5),
});

export type AiEvaluationOutput = z.infer<typeof aiEvaluationOutputSchema>;
export type BatchScreenBody = z.infer<typeof batchScreenBodySchema>;
