import { z } from "zod";
import { jsonError, jsonOk, parseJsonBody } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createCvSignedUrl, deleteCvFromStorage } from "@/lib/storage/cvs";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { updateCandidateSchema } from "@/lib/validators/candidates";
import { uuidSchema } from "@/lib/validators/jobs";
import type { CandidateRow } from "@/types/database";

type CandidateRouteContext = {
  params: Promise<{ id: string }>;
};

async function findOwnedCandidate(candidateId: string): Promise<{
  candidate: CandidateRow | null;
  errorMessage: string | null;
}> {
  const supabase = createSupabaseAdmin();

  const { data: candidate, error: candidateError } = await supabase
    .from("candidates")
    .select("*")
    .eq("id", candidateId)
    .maybeSingle();

  if (candidateError) {
    return { candidate: null, errorMessage: candidateError.message };
  }

  if (!candidate) {
    return { candidate: null, errorMessage: null };
  }

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("id")
    .eq("id", candidate.job_id)
    .eq("company_id", DEMO_COMPANY_ID)
    .maybeSingle();

  if (jobError) {
    return { candidate: null, errorMessage: jobError.message };
  }

  if (!job) {
    return { candidate: null, errorMessage: null };
  }

  return { candidate, errorMessage: null };
}

export async function GET(
  _request: Request,
  context: CandidateRouteContext,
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
    const { candidate, errorMessage } = await findOwnedCandidate(candidateId);
    if (errorMessage) {
      return jsonError("Failed to fetch candidate", 500, errorMessage);
    }
    if (!candidate) {
      return jsonError("Candidate not found", 404);
    }

    const supabase = createSupabaseAdmin();
    const [cvSignedUrl, evaluationResult, scheduleResult] = await Promise.all([
      createCvSignedUrl(candidate.cv_url),
      supabase
        .from("evaluations")
        .select("*")
        .eq("candidate_id", candidateId)
        .maybeSingle(),
      supabase
        .from("interview_schedules")
        .select("*")
        .eq("candidate_id", candidateId)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
    ]);

    if (evaluationResult.error) {
      return jsonError(
        "Failed to fetch candidate evaluation",
        500,
        evaluationResult.error.message,
      );
    }

    if (scheduleResult.error) {
      return jsonError(
        "Failed to fetch interview schedule",
        500,
        scheduleResult.error.message,
      );
    }

    return jsonOk({
      candidate,
      cv_signed_url: cvSignedUrl,
      evaluation: evaluationResult.data ?? null,
      interview_schedule: scheduleResult.data ?? null,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function PATCH(
  request: Request,
  context: CandidateRouteContext,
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

    const body = await parseJsonBody(request);
    if (body === null) {
      return jsonError("Invalid JSON body", 400);
    }

    const parsedBody = updateCandidateSchema.safeParse(body);
    if (!parsedBody.success) {
      return jsonError(
        "Invalid update payload",
        400,
        z.flattenError(parsedBody.error),
      );
    }

    const candidateId = parsedId.data;
    const { candidate: existingCandidate, errorMessage } =
      await findOwnedCandidate(candidateId);
    if (errorMessage) {
      return jsonError("Failed to verify candidate", 500, errorMessage);
    }
    if (!existingCandidate) {
      return jsonError("Candidate not found", 404);
    }

    const supabase = createSupabaseAdmin();
    const { data: candidate, error: updateError } = await supabase
      .from("candidates")
      .update(parsedBody.data)
      .eq("id", candidateId)
      .select("*")
      .single();

    if (updateError) {
      return jsonError(
        "Failed to update candidate",
        500,
        updateError.message,
      );
    }

    return jsonOk({ candidate });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function DELETE(
  _request: Request,
  context: CandidateRouteContext,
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
    const { candidate, errorMessage } = await findOwnedCandidate(candidateId);
    if (errorMessage) {
      return jsonError("Failed to verify candidate", 500, errorMessage);
    }
    if (!candidate) {
      return jsonError("Candidate not found", 404);
    }

    const supabase = createSupabaseAdmin();
    const { error: deleteError } = await supabase
      .from("candidates")
      .delete()
      .eq("id", candidateId);

    if (deleteError) {
      return jsonError(
        "Failed to delete candidate",
        500,
        deleteError.message,
      );
    }

    await deleteCvFromStorage(candidate.cv_url);

    return jsonOk({ deleted_id: candidateId });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
