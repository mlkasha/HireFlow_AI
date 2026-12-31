import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { screenSingleCandidate } from "@/lib/screening/run";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { uuidSchema } from "@/lib/validators/jobs";

type CandidateScreenRouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  _request: Request,
  context: CandidateScreenRouteContext,
) {
  try {
    const { id } = await context.params;
    const parsedId = uuidSchema.safeParse(id);
    if (!parsedId.success) {
      return jsonError(
        "Invalid candidate id",
        400,
        z.flattenError(parsedId.error),
      );
    }

    const candidateId = parsedId.data;
    const supabase = createSupabaseAdmin();

    const { data: candidate, error: candidateError } = await supabase
      .from("candidates")
      .select("*")
      .eq("id", candidateId)
      .maybeSingle();

    if (candidateError) {
      return jsonError(
        "Failed to fetch candidate",
        500,
        candidateError.message,
      );
    }
    if (!candidate) {
      return jsonError("Candidate not found", 404);
    }

    const { data: job, error: jobError } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", candidate.job_id)
      .eq("company_id", DEMO_COMPANY_ID)
      .maybeSingle();

    if (jobError) {
      return jsonError("Failed to verify candidate job", 500, jobError.message);
    }
    if (!job) {
      return jsonError("Candidate not found", 404);
    }

    if (!candidate.cv_text?.trim()) {
      return jsonError("Candidate CV text is empty", 400);
    }

    const result = await screenSingleCandidate(job, candidate);
    return jsonOk(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
