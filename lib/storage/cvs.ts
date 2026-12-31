import "server-only";
import { DEMO_COMPANY_ID } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";

export const CV_BUCKET = "cvs";
export const MAX_CV_FILE_BYTES = 2 * 1024 * 1024;
export const MAX_CV_BATCH_BYTES = 4 * 1024 * 1024;
export const MAX_CV_BATCH_COUNT = 5;

export function isStorageCvPath(storagePath: string): boolean {
  const trimmed = storagePath.trim();
  if (!trimmed) {
    return false;
  }
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("demo://")
  ) {
    return false;
  }
  return trimmed.includes("/");
}

export function sanitizeFileName(name: string): string {
  const baseName = name.split(/[/\\]/).pop() ?? "resume.pdf";
  const withoutExt = baseName.replace(/\.pdf$/i, "");
  const cleaned = withoutExt
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

  return `${cleaned || "resume"}.pdf`;
}

export async function uploadCvToStorage(
  jobId: string,
  fileName: string,
  data: Uint8Array,
): Promise<string> {
  const sanitizedName = sanitizeFileName(fileName);
  const storagePath = `${DEMO_COMPANY_ID}/${jobId}/${crypto.randomUUID()}-${sanitizedName}`;
  const supabase = createSupabaseAdmin();

  const { error } = await supabase.storage
    .from(CV_BUCKET)
    .upload(storagePath, data, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (error) {
    throw new Error(`Failed to upload CV to storage: ${error.message}`);
  }

  return storagePath;
}

export async function deleteCvFromStorage(storagePath: string): Promise<void> {
  if (!isStorageCvPath(storagePath)) {
    return;
  }

  const supabase = createSupabaseAdmin();
  await supabase.storage.from(CV_BUCKET).remove([storagePath]);
}

export async function createCvSignedUrl(
  storagePath: string,
  expiresInSeconds = 3600,
): Promise<string | null> {
  if (!isStorageCvPath(storagePath)) {
    return null;
  }

  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase.storage
    .from(CV_BUCKET)
    .createSignedUrl(storagePath, expiresInSeconds);

  if (error || !data?.signedUrl) {
    return null;
  }

  return data.signedUrl;
}
