import { z } from "zod";
import { jsonError, jsonOk, parseJsonBody } from "@/lib/api/response";
import { getOwnedInterviewById } from "@/lib/interviews/service";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { updateInterviewBodySchema } from "@/lib/validators/interviews";
import { uuidSchema } from "@/lib/validators/jobs";
import type { InterviewScheduleUpdate } from "@/types/database";

type InterviewRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  context: InterviewRouteContext,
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

    const item = await getOwnedInterviewById(parsedId.data);
    if (!item) {
      return jsonError("Interview schedule not found", 404);
    }

    return jsonOk(item);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function PATCH(
  request: Request,
  context: InterviewRouteContext,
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

    const body = await parseJsonBody(request);
    if (body === null) {
      return jsonError("Invalid JSON body", 400);
    }

    const parsedBody = updateInterviewBodySchema.safeParse(body);
    if (!parsedBody.success) {
      return jsonError(
        "Invalid update payload",
        400,
        z.flattenError(parsedBody.error),
      );
    }

    const interviewId = parsedId.data;
    const existing = await getOwnedInterviewById(interviewId);
    if (!existing) {
      return jsonError("Interview schedule not found", 404);
    }

    if (existing.interview_schedule.status !== "pending") {
      return jsonError(
        "Only pending interview schedules can be updated",
        409,
      );
    }

    const updatePayload: InterviewScheduleUpdate = {};
    if (parsedBody.data.slot !== undefined) {
      updatePayload.slot = parsedBody.data.slot;
    }
    if (parsedBody.data.subject !== undefined) {
      updatePayload.subject = parsedBody.data.subject;
    }
    if (parsedBody.data.draft !== undefined) {
      updatePayload.draft = parsedBody.data.draft;
    }

    const supabase = createSupabaseAdmin();
    const { data: updatedSchedule, error: updateError } = await supabase
      .from("interview_schedules")
      .update(updatePayload)
      .eq("id", interviewId)
      .select("*")
      .single();

    if (updateError) {
      return jsonError(
        "Failed to update interview schedule",
        500,
        updateError.message,
      );
    }

    return jsonOk({
      interview_schedule: updatedSchedule,
      candidate: existing.candidate,
      job: existing.job,
      evaluation: existing.evaluation,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
