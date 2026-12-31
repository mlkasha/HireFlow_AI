import { z } from "zod";
import { jsonError, jsonOk, parseJsonBody } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { createJobSchema, jobStatusSchema } from "@/lib/validators/jobs";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const statusParam = url.searchParams.get("status");

    let statusFilter: z.infer<typeof jobStatusSchema> | undefined;
    if (statusParam !== null) {
      const parsedStatus = jobStatusSchema.safeParse(statusParam);
      if (!parsedStatus.success) {
        return jsonError(
          "Invalid status query parameter",
          400,
          z.flattenError(parsedStatus.error),
        );
      }
      statusFilter = parsedStatus.data;
    }

    const supabase = createSupabaseAdmin();
    let query = supabase
      .from("jobs")
      .select("*")
      .eq("company_id", DEMO_COMPANY_ID)
      .order("created_at", { ascending: false });

    if (statusFilter) {
      query = query.eq("status", statusFilter);
    }

    const { data: jobs, error: jobsError } = await query;
    if (jobsError) {
      return jsonError("Failed to fetch jobs", 500, jobsError.message);
    }

    const candidateCountByJob = new Map<string, number>();
    const jobIds = jobs.map((job) => job.id);

    if (jobIds.length > 0) {
      const { data: candidates, error: candidatesError } = await supabase
        .from("candidates")
        .select("job_id")
        .in("job_id", jobIds);

      if (candidatesError) {
        return jsonError(
          "Failed to count candidates",
          500,
          candidatesError.message,
        );
      }

      for (const candidate of candidates) {
        candidateCountByJob.set(
          candidate.job_id,
          (candidateCountByJob.get(candidate.job_id) ?? 0) + 1,
        );
      }
    }

    const jobsWithCount = jobs.map((job) => ({
      ...job,
      candidate_count: candidateCountByJob.get(job.id) ?? 0,
    }));

    return jsonOk({ jobs: jobsWithCount });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = await parseJsonBody(request);
    if (body === null) {
      return jsonError("Invalid JSON body", 400);
    }

    const parsed = createJobSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(
        "Invalid job payload",
        400,
        z.flattenError(parsed.error),
      );
    }

    const supabase = createSupabaseAdmin();
    const { data: job, error } = await supabase
      .from("jobs")
      .insert({
        company_id: DEMO_COMPANY_ID,
        title: parsed.data.title,
        description: parsed.data.description,
        skills: parsed.data.skills,
        min_exp: parsed.data.min_exp,
        min_score: parsed.data.min_score,
        status: parsed.data.status,
      })
      .select("*")
      .single();

    if (error) {
      return jsonError("Failed to create job", 500, error.message);
    }

    return jsonOk({ job }, 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
