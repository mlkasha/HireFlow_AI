import "server-only";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import type {
  CandidateRow,
  EvaluationRow,
  InterviewScheduleRow,
  JobRow,
  ScheduleStatus,
} from "@/types/database";

export type InterviewScheduleItem = {
  interview_schedule: InterviewScheduleRow;
  candidate: CandidateRow;
  job: JobRow;
  evaluation: EvaluationRow | null;
};

export async function getOwnedInterviewById(
  interviewId: string,
): Promise<InterviewScheduleItem | null> {
  const supabase = createSupabaseAdmin();

  const { data: schedule, error: scheduleError } = await supabase
    .from("interview_schedules")
    .select("*")
    .eq("id", interviewId)
    .maybeSingle();

  if (scheduleError) {
    throw new Error(`Failed to fetch interview schedule: ${scheduleError.message}`);
  }
  if (!schedule) {
    return null;
  }

  const { data: candidate, error: candidateError } = await supabase
    .from("candidates")
    .select("*")
    .eq("id", schedule.candidate_id)
    .maybeSingle();

  if (candidateError) {
    throw new Error(`Failed to fetch candidate: ${candidateError.message}`);
  }
  if (!candidate) {
    return null;
  }

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", candidate.job_id)
    .eq("company_id", DEMO_COMPANY_ID)
    .maybeSingle();

  if (jobError) {
    throw new Error(`Failed to verify candidate job: ${jobError.message}`);
  }
  if (!job) {
    return null;
  }

  const { data: evaluation, error: evaluationError } = await supabase
    .from("evaluations")
    .select("*")
    .eq("candidate_id", candidate.id)
    .maybeSingle();

  if (evaluationError) {
    throw new Error(`Failed to fetch evaluation: ${evaluationError.message}`);
  }

  return {
    interview_schedule: schedule,
    candidate,
    job,
    evaluation: evaluation ?? null,
  };
}

export async function listOwnedInterviews(
  status?: ScheduleStatus,
): Promise<InterviewScheduleItem[]> {
  const supabase = createSupabaseAdmin();

  const { data: jobs, error: jobsError } = await supabase
    .from("jobs")
    .select("*")
    .eq("company_id", DEMO_COMPANY_ID);

  if (jobsError) {
    throw new Error(`Failed to fetch jobs: ${jobsError.message}`);
  }
  if (jobs.length === 0) {
    return [];
  }

  const jobById = new Map<string, JobRow>();
  for (const job of jobs) {
    jobById.set(job.id, job);
  }

  const jobIds = jobs.map((job) => job.id);
  const { data: candidates, error: candidatesError } = await supabase
    .from("candidates")
    .select("*")
    .in("job_id", jobIds);

  if (candidatesError) {
    throw new Error(`Failed to fetch candidates: ${candidatesError.message}`);
  }
  if (candidates.length === 0) {
    return [];
  }

  const candidateById = new Map<string, CandidateRow>();
  for (const candidate of candidates) {
    candidateById.set(candidate.id, candidate);
  }

  const candidateIds = candidates.map((candidate) => candidate.id);
  let schedulesQuery = supabase
    .from("interview_schedules")
    .select("*")
    .in("candidate_id", candidateIds)
    .order("created_at", { ascending: false });

  if (status) {
    schedulesQuery = schedulesQuery.eq("status", status);
  }

  const { data: schedules, error: schedulesError } = await schedulesQuery;
  if (schedulesError) {
    throw new Error(
      `Failed to fetch interview schedules: ${schedulesError.message}`,
    );
  }
  if (schedules.length === 0) {
    return [];
  }

  const scheduleCandidateIds = Array.from(
    new Set(schedules.map((schedule) => schedule.candidate_id)),
  );
  const { data: evaluations, error: evaluationsError } = await supabase
    .from("evaluations")
    .select("*")
    .in("candidate_id", scheduleCandidateIds);

  if (evaluationsError) {
    throw new Error(`Failed to fetch evaluations: ${evaluationsError.message}`);
  }

  const evaluationByCandidateId = new Map<string, EvaluationRow>();
  for (const evaluation of evaluations) {
    evaluationByCandidateId.set(evaluation.candidate_id, evaluation);
  }

  const items: InterviewScheduleItem[] = [];
  for (const schedule of schedules) {
    const candidate = candidateById.get(schedule.candidate_id);
    if (!candidate) {
      continue;
    }
    const job = jobById.get(candidate.job_id);
    if (!job) {
      continue;
    }
    items.push({
      interview_schedule: schedule,
      candidate,
      job,
      evaluation: evaluationByCandidateId.get(candidate.id) ?? null,
    });
  }

  return items;
}
