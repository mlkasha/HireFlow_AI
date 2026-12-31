import { z } from "zod";
import { jsonError, jsonOk, parseJsonBody } from "@/lib/api/response";
import { DEMO_COMPANY_ID, DEMO_COMPANY_SEED } from "@/lib/constants/demo";
import { createSupabaseAdmin } from "@/lib/supabase/server";
import { demoSessionSchema } from "@/lib/validators/jobs";

export async function GET() {
  try {
    const supabase = createSupabaseAdmin();

    const { data: existingCompany, error: fetchError } = await supabase
      .from("companies")
      .select("*")
      .eq("id", DEMO_COMPANY_ID)
      .maybeSingle();

    if (fetchError) {
      return jsonError("Failed to fetch demo company", 500, fetchError.message);
    }

    if (existingCompany) {
      return jsonOk({ company: existingCompany });
    }

    const { data: seededCompany, error: upsertError } = await supabase
      .from("companies")
      .upsert(DEMO_COMPANY_SEED, { onConflict: "id" })
      .select("*")
      .single();

    if (upsertError) {
      return jsonError(
        "Failed to initialize demo company",
        500,
        upsertError.message,
      );
    }

    return jsonOk({ company: seededCompany });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}

export async function POST(request: Request) {
  try {
    const rawBody = await parseJsonBody(request);
    if (
      rawBody !== null &&
      (typeof rawBody !== "object" || Array.isArray(rawBody))
    ) {
      return jsonError("Invalid request payload", 400);
    }

    const parsed = demoSessionSchema.partial().safeParse(rawBody ?? {});
    if (!parsed.success) {
      return jsonError(
        "Invalid demo session payload",
        400,
        z.flattenError(parsed.error),
      );
    }

    const payload = {
      id: DEMO_COMPANY_ID,
      name: parsed.data.name ?? DEMO_COMPANY_SEED.name,
      industry:
        parsed.data.industry !== undefined
          ? parsed.data.industry
          : DEMO_COMPANY_SEED.industry,
      hr_email: parsed.data.hr_email ?? DEMO_COMPANY_SEED.hr_email,
    };

    const supabase = createSupabaseAdmin();
    const { data: company, error } = await supabase
      .from("companies")
      .upsert(payload, { onConflict: "id" })
      .select("*")
      .single();

    if (error) {
      return jsonError("Failed to upsert demo company", 500, error.message);
    }

    return jsonOk({ company });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return jsonError(message, 500);
  }
}
