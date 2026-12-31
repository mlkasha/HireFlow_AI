import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import {
  createInterviewCalendarEvent,
  deleteInterviewCalendarEvent,
} from "@/lib/integrations/google-calendar";
import type { CreateCalendarEventResult } from "@/lib/integrations/google-calendar";
import { sendInterviewInvitationEmail } from "@/lib/integrations/resend";
import type { SendInterviewEmailResult } from "@/lib/integrations/resend";
import { getOwnedInterviewById } from "@/lib/interviews/service";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { approveInterviewBodySchema } from "@/lib/validators/interviews";
import { uuidSchema } from "@/lib/validators/jobs";

type ApproveInterviewRouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  request: Request,
  context: ApproveInterviewRouteContext,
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

    const rawText = await request.text();
    let bodyInput: unknown = {};
    if (rawText.trim().length > 0) {
      try {
        bodyInput = JSON.parse(rawText);
      } catch {
        return jsonError("Invalid JSON body", 400);
      }
    }

    const parsedBody = approveInterviewBodySchema.safeParse(bodyInput);
    if (!parsedBody.success) {
      return jsonError(
        "Invalid approval payload",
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
        "Interview schedule has already been approved or rejected",
        409,
      );
    }

    const resolvedSlot =
      parsedBody.data.slot ?? existing.interview_schedule.slot;
    if (!resolvedSlot || !resolvedSlot.trim()) {
      return jsonError(
        "Interview slot must be provided before approval",
        400,
      );
    }

    const slotMs = Date.parse(resolvedSlot);
    if (Number.isNaN(slotMs)) {
      return jsonError("Stored interview slot is not a valid datetime", 400);
    }
    const finalSlotIso = new Date(slotMs).toISOString();

    const finalSubject =
      parsedBody.data.subject ??
      existing.interview_schedule.subject ??
      `Interview Invitation: ${existing.job.title}`;
    const finalDraft =
      parsedBody.data.draft ??
      existing.interview_schedule.draft ??
      [
        `Hi ${existing.candidate.name},`,
        "",
        `We are pleased to invite you to an interview for the ${existing.job.title} position.`,
        "",
        "Best regards,",
        "Hiring Team",
      ].join("\n");

    let calendarResult: CreateCalendarEventResult;
    try {
      calendarResult = await createInterviewCalendarEvent({
        summary: `Interview: ${existing.candidate.name} - ${existing.job.title}`,
        description: finalDraft,
        startIso: finalSlotIso,
        durationMinutes: parsedBody.data.duration_minutes,
        requestId: interviewId,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to create Google Calendar event";
      return jsonError("Failed to create Google Calendar event", 502, message);
    }

    const finalMeetUrl = parsedBody.data.meet_url ?? calendarResult.meet_url;

    let emailResult: SendInterviewEmailResult;
    try {
      emailResult = await sendInterviewInvitationEmail({
        to: existing.candidate.email,
        candidateName: existing.candidate.name,
        jobTitle: existing.job.title,
        subject: finalSubject,
        draft: finalDraft,
        slotIso: finalSlotIso,
        eventUrl: calendarResult.event_url,
        meetUrl: finalMeetUrl,
      });
    } catch (error) {
      await deleteInterviewCalendarEvent(calendarResult.event_id);
      const message =
        error instanceof Error
          ? error.message
          : "Failed to send interview invitation email";
      return jsonError(
        "Failed to send interview invitation email",
        502,
        message,
      );
    }

    const supabase = createSupabaseAdmin();
    const approvedAt = new Date().toISOString();

    const { data: updatedSchedule, error: scheduleUpdateError } = await supabase
      .from("interview_schedules")
      .update({
        slot: finalSlotIso,
        subject: finalSubject,
        draft: finalDraft,
        status: "approved",
        event_id: calendarResult.event_id,
        event_url: calendarResult.event_url,
        meet_url: finalMeetUrl,
        approved_at: approvedAt,
      })
      .eq("id", interviewId)
      .select("*")
      .single();

    if (scheduleUpdateError) {
      return jsonError(
        "Failed to update interview schedule status",
        500,
        scheduleUpdateError.message,
      );
    }

    const { data: updatedCandidate, error: candidateUpdateError } =
      await supabase
        .from("candidates")
        .update({ status: "shortlisted" })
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
      delivery: {
        mode: emailResult.mode,
        calendar_event_id: calendarResult.event_id,
        email_id: emailResult.email_id,
        recipient: emailResult.recipient,
        original_recipient: emailResult.original_recipient,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
