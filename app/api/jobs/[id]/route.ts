import { z } from "zod";
import { jsonError, jsonOk, parseJsonBody } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { updateJobSchema, uuidSchema } from "@/lib/validators/jobs";

type JobRouteContext = {
  params: Promise<{ id: string }>;
};

async function resolveJobId(context: JobRouteContext) {
  const { id } = await context.params;
  return uuidSchema.safeParse(id);
}

export async function GET(_request: Request, context: JobRouteContext) {
  try {
    const parsedId = await resolveJobId(context);
    if (!parsedId.success) {
      return jsonError(
        "Invalid job id",
        400,
        z.flattenError(parsedId.error),
      );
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
      return jsonError("Failed to fetch job", 500, jobError.message);
    }

    if (!job) {
      return jsonError("Job not found", 404);
    }

    const { count, error: countError } = await supabase
      .from("candidates")
      .select("*", { count: "exact", head: true })
      .eq("job_id", jobId);

    if (countError) {
      return jsonError("Failed to count candidates", 500, countError.message);
    }

    return jsonOk({
      job: {
        ...job,
        candidate_count: count ?? 0,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function PATCH(request: Request, context: JobRouteContext) {
  try {
    const parsedId = await resolveJobId(context);
    if (!parsedId.success) {
      return jsonError(
        "Invalid job id",
        400,
        z.flattenError(parsedId.error),
      );
    }

    const body = await parseJsonBody(request);
    if (body === null) {
      return jsonError("Invalid JSON body", 400);
    }

    const parsedBody = updateJobSchema.safeParse(body);
    if (!parsedBody.success) {
      return jsonError(
        "Invalid update payload",
        400,
        z.flattenError(parsedBody.error),
      );
    }

    const jobId = parsedId.data;
    const supabase = createSupabaseAdmin();

    const { data: job, error } = await supabase
      .from("jobs")
      .update(parsedBody.data)
      .eq("id", jobId)
      .eq("company_id", DEMO_COMPANY_ID)
      .select("*")
      .maybeSingle();

    if (error) {
      return jsonError("Failed to update job", 500, error.message);
    }

    if (!job) {
      return jsonError("Job not found", 404);
    }

    return jsonOk({ job });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function DELETE(_request: Request, context: JobRouteContext) {
  try {
    const parsedId = await resolveJobId(context);
    if (!parsedId.success) {
      return jsonError(
        "Invalid job id",
        400,
        z.flattenError(parsedId.error),
      );
    }

    const jobId = parsedId.data;
    const supabase = createSupabaseAdmin();

    const { data: deletedJob, error } = await supabase
      .from("jobs")
      .delete()
      .eq("id", jobId)
      .eq("company_id", DEMO_COMPANY_ID)
      .select("id")
      .maybeSingle();

    if (error) {
      return jsonError("Failed to delete job", 500, error.message);
    }

    if (!deletedJob) {
      return jsonError("Job not found", 404);
    }

    return jsonOk({ deleted_id: deletedJob.id });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
