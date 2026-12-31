import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { DEMO_CANDIDATES } from "@/lib/constants/demo-candidates";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { uuidSchema } from "@/lib/validators/jobs";
import type { CandidateInsert } from "@/types/database";

type DemoCandidatesRouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  _request: Request,
  context: DemoCandidatesRouteContext,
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
      .select("id")
      .eq("id", jobId)
      .eq("company_id", DEMO_COMPANY_ID)
      .maybeSingle();

    if (jobError) {
      return jsonError("Failed to verify job", 500, jobError.message);
    }
    if (!job) {
      return jsonError("Job not found", 404);
    }

    const { data: existingCandidates, error: existingError } = await supabase
      .from("candidates")
      .select("email")
      .eq("job_id", jobId);

    if (existingError) {
      return jsonError(
        "Failed to check existing candidates",
        500,
        existingError.message,
      );
    }

    const existingEmails = new Set(
      existingCandidates.map((candidate) => candidate.email.toLowerCase()),
    );

    const pendingInserts: CandidateInsert[] = DEMO_CANDIDATES.filter(
      (seed) => !existingEmails.has(seed.email.toLowerCase()),
    ).map((seed) => ({
      job_id: jobId,
      name: seed.name,
      email: seed.email,
      cv_url: seed.cv_url,
      cv_text: seed.cv_text,
      status: "uploaded",
    }));

    let insertedCount = 0;
    if (pendingInserts.length > 0) {
      const { data: insertedRows, error: insertError } = await supabase
        .from("candidates")
        .insert(pendingInserts)
        .select("id");

      if (insertError) {
        return jsonError(
          "Failed to insert demo candidates",
          500,
          insertError.message,
        );
      }

      insertedCount = insertedRows.length;
    }

    const { data: candidates, error: fetchError } = await supabase
      .from("candidates")
      .select("*")
      .eq("job_id", jobId)
      .order("created_at", { ascending: false });

    if (fetchError) {
      return jsonError(
        "Failed to fetch candidates",
        500,
        fetchError.message,
      );
    }

    return jsonOk(
      {
        candidates,
        inserted_count: insertedCount,
      },
      201,
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
