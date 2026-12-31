import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { screenSingleCandidate } from "@/lib/screening/run";
import type { ScreenCandidateResult } from "@/lib/screening/run";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { uuidSchema } from "@/lib/validators/jobs";
import { batchScreenBodySchema } from "@/lib/validators/screening";

type JobScreenRouteContext = {
  params: Promise<{ id: string }>;
};

type BatchScreenErrorItem = {
  candidate_id: string;
  candidate_name: string;
  error: string;
};

export async function POST(request: Request, context: JobScreenRouteContext) {
  try {
    const { id } = await context.params;
    const parsedId = uuidSchema.safeParse(id);
    if (!parsedId.success) {
      return jsonError("Invalid job id", 400, z.flattenError(parsedId.error));
    }

    const rawText = await request.text();
    let bodyInput: unknown = {};
    if (rawText.trim().length > 0) {
      try {
        bodyInput = JSON.parse(rawText);
      } catch {
        return jsonError("Invalid JSON body", 400);
      }
    }

    const parsedBody = batchScreenBodySchema.safeParse(bodyInput);
    if (!parsedBody.success) {
      return jsonError(
        "Invalid batch screening payload",
        400,
        z.flattenError(parsedBody.error),
      );
    }

    const jobId = parsedId.data;
    const supabase = createSupabaseAdmin();

    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", jobId)
      .eq("company_id", DEMO_COMPANY_ID)
      .maybeSingle();

    if (jobError) {
      return jsonError("Failed to verify job", 500, jobError.message);
    }
    if (!job) {
      return jsonError("Job not found", 404);
    }

    let candidatesQuery = supabase
      .from("candidates")
      .select("*")
      .eq("job_id", jobId);

    if (parsedBody.data.candidate_ids) {
      const uniqueIds = Array.from(new Set(parsedBody.data.candidate_ids));
      candidatesQuery = candidatesQuery.in("id", uniqueIds).limit(5);
    } else {
      candidatesQuery = candidatesQuery
        .eq("status", "uploaded")
        .order("created_at", { ascending: true })
        .limit(parsedBody.data.limit);
    }

    const { data: candidates, error: candidatesError } = await candidatesQuery;
    if (candidatesError) {
      return jsonError(
        "Failed to fetch candidates for screening",
        500,
        candidatesError.message,
      );
    }

    if (candidates.length === 0) {
      return jsonOk({
        processed_count: 0,
        failed_count: 0,
        results: [],
        errors: [],
      });
    }

    const results: ScreenCandidateResult[] = [];
    const errors: BatchScreenErrorItem[] = [];

    for (const candidate of candidates) {
      try {
        const screened = await screenSingleCandidate(job, candidate);
        results.push(screened);
      } catch (error) {
        errors.push({
          candidate_id: candidate.id,
          candidate_name: candidate.name,
          error:
            error instanceof Error ? error.message : "Failed to screen candidate",
        });
      }
    }

    return jsonOk({
      processed_count: results.length,
      failed_count: errors.length,
      results,
      errors,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
