import { z } from "zod";
import { jsonError, jsonOk } from "@/lib/api/response";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { extractPdfText, inferCandidateMeta } from "@/lib/pdf/extract";
import {
  deleteCvFromStorage,
  MAX_CV_BATCH_BYTES,
  MAX_CV_BATCH_COUNT,
  MAX_CV_FILE_BYTES,
  uploadCvToStorage,
} from "@/lib/storage/cvs";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { candidateStatusSchema } from "@/lib/validators/candidates";
import { uuidSchema } from "@/lib/validators/jobs";
import type { CandidateRow } from "@/types/database";

type JobCandidatesRouteContext = {
  params: Promise<{ id: string }>;
};

type PreparedUpload = {
  fileName: string;
  bytes: Uint8Array;
  name: string;
  email: string;
  cvText: string;
};

function buildFallbackEmail(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.|\.$/g, "")
    .slice(0, 32);
  const shortId = crypto.randomUUID().slice(0, 8);
  return `${slug || "candidate"}.${shortId}@candidate.local`;
}

function isPdfFile(file: File): boolean {
  return (
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  );
}

async function verifyOwnedJob(jobId: string) {
  const supabase = createSupabaseAdmin();
  return supabase
    .from("jobs")
    .select("id")
    .eq("id", jobId)
    .eq("company_id", DEMO_COMPANY_ID)
    .maybeSingle();
}

export async function GET(
  request: Request,
  context: JobCandidatesRouteContext,
) {
  try {
    const { id } = await context.params;
    const parsedId = uuidSchema.safeParse(id);
    if (!parsedId.success) {
      return jsonError("Invalid job id", 400, z.flattenError(parsedId.error));
    }

    const url = new URL(request.url);
    const statusParam = url.searchParams.get("status");
    let statusFilter: z.infer<typeof candidateStatusSchema> | undefined;

    if (statusParam !== null) {
      const parsedStatus = candidateStatusSchema.safeParse(statusParam);
      if (!parsedStatus.success) {
        return jsonError(
          "Invalid candidate status query parameter",
          400,
          z.flattenError(parsedStatus.error),
        );
      }
      statusFilter = parsedStatus.data;
    }

    const jobId = parsedId.data;
    const { data: job, error: jobError } = await verifyOwnedJob(jobId);
    if (jobError) {
      return jsonError("Failed to verify job", 500, jobError.message);
    }
    if (!job) {
      return jsonError("Job not found", 404);
    }

    const supabase = createSupabaseAdmin();
    let query = supabase
      .from("candidates")
      .select("*")
      .eq("job_id", jobId)
      .order("created_at", { ascending: false });

    if (statusFilter) {
      query = query.eq("status", statusFilter);
    }

    const { data: candidates, error: candidatesError } = await query;
    if (candidatesError) {
      return jsonError(
        "Failed to fetch candidates",
        500,
        candidatesError.message,
      );
    }

    return jsonOk({ candidates });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function POST(
  request: Request,
  context: JobCandidatesRouteContext,
) {
  try {
    const { id } = await context.params;
    const parsedId = uuidSchema.safeParse(id);
    if (!parsedId.success) {
      return jsonError("Invalid job id", 400, z.flattenError(parsedId.error));
    }

    const jobId = parsedId.data;
    const { data: job, error: jobError } = await verifyOwnedJob(jobId);
    if (jobError) {
      return jsonError("Failed to verify job", 500, jobError.message);
    }
    if (!job) {
      return jsonError("Job not found", 404);
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return jsonError("Invalid multipart/form-data payload", 400);
    }

    const rawEntries = [
      ...formData.getAll("files"),
      ...formData.getAll("file"),
    ];
    const files = rawEntries.filter(
      (entry): entry is File => entry instanceof File,
    );

    if (files.length === 0) {
      return jsonError("At least one PDF file is required", 400);
    }

    if (files.length > MAX_CV_BATCH_COUNT) {
      return jsonError(
        `Maximum ${MAX_CV_BATCH_COUNT} PDF files allowed per request`,
        400,
      );
    }

    let totalBytes = 0;
    for (const file of files) {
      if (!isPdfFile(file)) {
        return jsonError(`File "${file.name}" must be a PDF`, 400);
      }
      if (file.size <= 0) {
        return jsonError(`File "${file.name}" is empty`, 400);
      }
      if (file.size > MAX_CV_FILE_BYTES) {
        return jsonError(
          `File "${file.name}" exceeds the 2 MB size limit`,
          400,
        );
      }
      totalBytes += file.size;
    }

    if (totalBytes > MAX_CV_BATCH_BYTES) {
      return jsonError("Total upload size exceeds the 4 MB batch limit", 400);
    }

    const preparedUploads: PreparedUpload[] = [];
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      let cvText = "";
      try {
        cvText = await extractPdfText(bytes);
      } catch {
        return jsonError(
          `Failed to extract text from PDF "${file.name}"`,
          400,
        );
      }

      if (!cvText) {
        return jsonError(
          `PDF "${file.name}" does not contain extractable text`,
          400,
        );
      }

      const meta = inferCandidateMeta(cvText, file.name);
      preparedUploads.push({
        fileName: file.name,
        bytes,
        name: meta.name,
        email: meta.email ?? buildFallbackEmail(meta.name),
        cvText,
      });
    }

    const supabase = createSupabaseAdmin();
    const insertedCandidates: CandidateRow[] = [];

    for (const item of preparedUploads) {
      const storagePath = await uploadCvToStorage(
        jobId,
        item.fileName,
        item.bytes,
      );

      const { data: candidate, error: insertError } = await supabase
        .from("candidates")
        .insert({
          job_id: jobId,
          name: item.name,
          email: item.email,
          cv_url: storagePath,
          cv_text: item.cvText,
          status: "uploaded",
        })
        .select("*")
        .single();

      if (insertError) {
        await deleteCvFromStorage(storagePath);
        return jsonError(
          `Failed to save candidate "${item.name}"`,
          500,
          insertError.message,
        );
      }

      insertedCandidates.push(candidate);
    }

    return jsonOk({ candidates: insertedCandidates }, 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
