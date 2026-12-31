import "server-only";
import { evaluateCandidateWithGemini } from "@/lib/ai/gemini";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import type {
  CandidateRow,
  CandidateStatus,
  EvaluationRow,
  InterviewScheduleRow,
  JobRow,
} from "@/types/database";

export type ScreenCandidateResult = {
  candidate: CandidateRow;
  evaluation: EvaluationRow;
  interview_schedule: InterviewScheduleRow | null;
};

function buildInterviewDraft(job: JobRow, candidate: CandidateRow): {
  subject: string;
  draft: string;
} {
  return {
    subject: `Interview Invitation: ${job.title}`,
    draft: [
      `Hi ${candidate.name},`,
      "",
      `Thank you for applying for the ${job.title} position. After reviewing your profile, our hiring team would like to invite you to an interview.`,
      "",
      "Please let us know if the proposed schedule works for you.",
      "",
      "Best regards,",
      "Hiring Team",
    ].join("\n"),
  };
}

export async function screenSingleCandidate(
  job: JobRow,
  candidate: CandidateRow,
): Promise<ScreenCandidateResult> {
  const cvText = candidate.cv_text?.trim() ?? "";
  if (!cvText) {
    throw new Error("Candidate CV text is empty");
  }

  const supabase = createSupabaseAdmin();
  const previousStatus: CandidateStatus =
    candidate.status === "screening" ? "uploaded" : candidate.status;

  const { error: startError } = await supabase
    .from("candidates")
    .update({ status: "screening" })
    .eq("id", candidate.id);

  if (startError) {
    throw new Error(`Failed to mark candidate as screening: ${startError.message}`);
  }

  let evaluation: EvaluationRow;
  try {
    const aiOutput = await evaluateCandidateWithGemini({ job, candidate });

    const { data: savedEvaluation, error: evaluationError } = await supabase
      .from("evaluations")
      .upsert(
        {
          candidate_id: candidate.id,
          score: aiOutput.score,
          reason: aiOutput.reason,
          matched: aiOutput.matched,
          gaps: aiOutput.gaps,
          questions: aiOutput.questions,
          recommended: aiOutput.recommended,
        },
        { onConflict: "candidate_id" },
      )
      .select("*")
      .single();

    if (evaluationError) {
      throw new Error(`Failed to save evaluation: ${evaluationError.message}`);
    }

    evaluation = savedEvaluation;
  } catch (error) {
    await supabase
      .from("candidates")
      .update({ status: previousStatus })
      .eq("id", candidate.id);
    throw error;
  }

  const { data: updatedCandidate, error: finishError } = await supabase
    .from("candidates")
    .update({ status: "evaluated" })
    .eq("id", candidate.id)
    .select("*")
    .single();

  if (finishError) {
    throw new Error(`Failed to mark candidate as evaluated: ${finishError.message}`);
  }

  const { data: existingSchedule, error: scheduleFetchError } = await supabase
    .from("interview_schedules")
    .select("*")
    .eq("candidate_id", candidate.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (scheduleFetchError) {
    throw new Error(
      `Failed to check existing interview schedule: ${scheduleFetchError.message}`,
    );
  }

  let interviewSchedule: InterviewScheduleRow | null = existingSchedule;

  if (evaluation.recommended && !interviewSchedule) {
    const draftContent = buildInterviewDraft(job, updatedCandidate);
    const { data: createdSchedule, error: scheduleInsertError } = await supabase
      .from("interview_schedules")
      .insert({
        candidate_id: candidate.id,
        slot: null,
        subject: draftContent.subject,
        draft: draftContent.draft,
        status: "pending",
      })
      .select("*")
      .single();

    if (scheduleInsertError) {
      throw new Error(
        `Failed to create pending interview schedule: ${scheduleInsertError.message}`,
      );
    }

    interviewSchedule = createdSchedule;
  }

  return {
    candidate: updatedCandidate,
    evaluation,
    interview_schedule: interviewSchedule,
  };
}
