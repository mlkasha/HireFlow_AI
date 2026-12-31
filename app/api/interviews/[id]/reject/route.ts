import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { getOwnedInterviewById } from "@/lib/interviews/service";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { uuidSchema } from "@/lib/validators/jobs";

type RejectInterviewRouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  _request: Request,
  context: RejectInterviewRouteContext,
) {
  try {
    const { id } = await context.params;
    const parsedId = uuidSchema.safeParse(id);
    if (!parsedId.success) {
      return jsonError(
        "Invalid interview schedule id",
        400,
        z.flattenError(parsedId.error),
      );
    }

    const interviewId = parsedId.data;
    const existing = await getOwnedInterviewById(interviewId);
    if (!existing) {
      return jsonError("Interview schedule not found", 404);
    }

    if (existing.interview_schedule.status !== "pending") {
      return jsonError(
        "Interview schedule has already been approved or rejected",
        409,
      );
    }

    const supabase = createSupabaseAdmin();

    const { data: updatedSchedule, error: scheduleUpdateError } = await supabase
      .from("interview_schedules")
      .update({ status: "rejected" })
      .eq("id", interviewId)
      .select("*")
      .single();

    if (scheduleUpdateError) {
      return jsonError(
        "Failed to reject interview schedule",
        500,
        scheduleUpdateError.message,
      );
    }

    const { data: updatedCandidate, error: candidateUpdateError } =
      await supabase
        .from("candidates")
        .update({ status: "rejected" })
        .eq("id", existing.candidate.id)
        .select("*")
        .single();

    if (candidateUpdateError) {
      return jsonError(
        "Failed to update candidate status",
        500,
        candidateUpdateError.message,
      );
    }

    return jsonOk({
      interview_schedule: updatedSchedule,
      candidate: updatedCandidate,
      job: existing.job,
      evaluation: existing.evaluation,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
