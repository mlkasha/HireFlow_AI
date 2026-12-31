import { jsonError, jsonOk } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createSupabaseAdmin();

    const { data: jobs, error: jobsError } = await supabase
      .from("jobs")
      .select("*")
      .eq("company_id", DEMO_COMPANY_ID)
      .order("created_at", { ascending: false });

    if (jobsError) {
      return jsonError("Failed to fetch jobs", 500, jobsError.message);
    }

    const totalJobs = jobs.length;
    const activeJobs = jobs.filter((job) => job.status === "open").length;
    const jobIds = jobs.map((job) => job.id);

    const candidateCountByJob = new Map<string, number>();
    let totalCandidates = 0;
    let pendingApprovals = 0;
    let scheduledInterviews = 0;

    if (jobIds.length > 0) {
      const { data: candidates, error: candidatesError } = await supabase
        .from("candidates")
        .select("id, job_id")
        .in("job_id", jobIds);

      if (candidatesError) {
        return jsonError(
          "Failed to fetch candidates",
          500,
          candidatesError.message,
        );
      }

      totalCandidates = candidates.length;
      for (const candidate of candidates) {
        candidateCountByJob.set(
          candidate.job_id,
          (candidateCountByJob.get(candidate.job_id) ?? 0) + 1,
        );
      }

      const candidateIds = candidates.map((candidate) => candidate.id);
      if (candidateIds.length > 0) {
        const { data: schedules, error: schedulesError } = await supabase
          .from("interview_schedules")
          .select("status")
          .in("candidate_id", candidateIds);

        if (schedulesError) {
          return jsonError(
            "Failed to fetch interview schedules",
            500,
            schedulesError.message,
          );
        }

        for (const schedule of schedules) {
          if (schedule.status === "pending") {
            pendingApprovals += 1;
          } else if (schedule.status === "approved") {
            scheduledInterviews += 1;
          }
        }
      }
    }

    const recentJobs = jobs.slice(0, 5).map((job) => ({
      ...job,
      candidate_count: candidateCountByJob.get(job.id) ?? 0,
    }));

    return jsonOk({
      metrics: {
        total_jobs: totalJobs,
        active_jobs: activeJobs,
        total_candidates: totalCandidates,
        pending_approvals: pendingApprovals,
        scheduled_interviews: scheduledInterviews,
      },
      recent_jobs: recentJobs,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
