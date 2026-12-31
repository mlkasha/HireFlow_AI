import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { uuidSchema } from "@/lib/validators/jobs";
import type { EvaluationRow, InterviewScheduleRow } from "@/types/database";

type JobEvaluationsRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  context: JobEvaluationsRouteContext,
) {
  try {
    const { id } = await context.params;
    const parsedId = uuidSchema.safeParse(id);
    if (!parsedId.success) {
      return jsonError("Invalid job id", 400, z.flattenError(parsedId.error));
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

    const { data: candidates, error: candidatesError } = await supabase
      .from("candidates")
      .select("*")
      .eq("job_id", jobId)
      .order("created_at", { ascending: false });

    if (candidatesError) {
      return jsonError(
        "Failed to fetch candidates",
        500,
        candidatesError.message,
      );
    }

    if (candidates.length === 0) {
      return jsonOk({ job, items: [] });
    }

    const candidateIds = candidates.map((candidate) => candidate.id);
    const [evaluationsResult, schedulesResult] = await Promise.all([
      supabase
        .from("evaluations")
        .select("*")
        .in("candidate_id", candidateIds),
      supabase
        .from("interview_schedules")
        .select("*")
        .in("candidate_id", candidateIds)
        .order("created_at", { ascending: false }),
    ]);

    if (evaluationsResult.error) {
      return jsonError(
        "Failed to fetch evaluations",
        500,
        evaluationsResult.error.message,
      );
    }

    if (schedulesResult.error) {
      return jsonError(
        "Failed to fetch interview schedules",
        500,
        schedulesResult.error.message,
      );
    }

    const evaluationByCandidate = new Map<string, EvaluationRow>();
    for (const evaluation of evaluationsResult.data) {
      evaluationByCandidate.set(evaluation.candidate_id, evaluation);
    }

    const scheduleByCandidate = new Map<string, InterviewScheduleRow>();
    for (const schedule of schedulesResult.data) {
      if (!scheduleByCandidate.has(schedule.candidate_id)) {
        scheduleByCandidate.set(schedule.candidate_id, schedule);
      }
    }

    const items = candidates
      .map((candidate) => ({
        candidate,
        evaluation: evaluationByCandidate.get(candidate.id) ?? null,
        interview_schedule: scheduleByCandidate.get(candidate.id) ?? null,
      }))
      .sort((a, b) => {
        if (a.evaluation && b.evaluation) {
          if (b.evaluation.score !== a.evaluation.score) {
            return b.evaluation.score - a.evaluation.score;
          }
          return b.candidate.created_at.localeCompare(a.candidate.created_at);
        }
        if (a.evaluation) {
          return -1;
        }
        if (b.evaluation) {
          return 1;
        }
        return b.candidate.created_at.localeCompare(a.candidate.created_at);
      });

    return jsonOk({ job, items });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
