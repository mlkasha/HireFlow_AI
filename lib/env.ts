import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  const parsed = serverEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });

  if (!parsed.success) {
    const missingKeys = parsed.error.issues
      .map((issue) => issue.path.join("."))
      .filter(Boolean)
      .join(", ");
    throw new Error(`Invalid server environment variables: ${missingKeys}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}

const geminiEnvSchema = z.object({
  GEMINI_API_KEY: z.string().min(1),
});

export type GeminiEnv = z.infer<typeof geminiEnvSchema>;

let cachedGeminiEnv: GeminiEnv | null = null;

export function getGeminiEnv(): GeminiEnv {
  if (cachedGeminiEnv) {
    return cachedGeminiEnv;
  }

  const parsed = geminiEnvSchema.safeParse({
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  });

  if (!parsed.success) {
    const missingKeys = parsed.error.issues
      .map((issue) => issue.path.join("."))
      .filter(Boolean)
      .join(", ");
    throw new Error(`Invalid Gemini environment variables: ${missingKeys}`);
  }

  cachedGeminiEnv = parsed.data;
  return cachedGeminiEnv;
}

const interviewIntegrationModeSchema = z.enum(["live", "mock"]);

export type InterviewIntegrationMode = z.infer<
  typeof interviewIntegrationModeSchema
>;

let cachedIntegrationMode: InterviewIntegrationMode | null = null;

export function getInterviewIntegrationMode(): InterviewIntegrationMode {
  if (cachedIntegrationMode) {
    return cachedIntegrationMode;
  }

  const rawMode = process.env.INTERVIEW_INTEGRATION_MODE?.trim() ?? "";
  const effectiveMode = rawMode.length > 0 ? rawMode : "live";
  const parsed = interviewIntegrationModeSchema.safeParse(effectiveMode);

  if (!parsed.success) {
    throw new Error(
      "Invalid environment variable: INTERVIEW_INTEGRATION_MODE",
    );
  }

  cachedIntegrationMode = parsed.data;
  return cachedIntegrationMode;
}

const DEFAULT_RESEND_FROM_EMAIL = "HireFlow AI <onboarding@resend.dev>";

const resendEnvSchema = z.object({
  RESEND_API_KEY: z.string().trim().min(1),
  RESEND_FROM_EMAIL: z.string().trim().min(1),
  RESEND_TEST_TO_EMAIL: z.email().optional(),
});

export type ResendEnv = {
  RESEND_API_KEY: string;
  RESEND_FROM_EMAIL: string;
  RESEND_TEST_TO_EMAIL?: string;
};

let cachedResendEnv: ResendEnv | null = null;

export function getResendEnv(): ResendEnv {
  if (cachedResendEnv) {
    return cachedResendEnv;
  }

  const rawFrom = process.env.RESEND_FROM_EMAIL?.trim() ?? "";
  const rawTestTo = process.env.RESEND_TEST_TO_EMAIL?.trim() ?? "";

  const parsed = resendEnvSchema.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY?.trim() ?? "",
    RESEND_FROM_EMAIL:
      rawFrom.length > 0 ? rawFrom : DEFAULT_RESEND_FROM_EMAIL,
    ...(rawTestTo.length > 0 ? { RESEND_TEST_TO_EMAIL: rawTestTo } : {}),
  });

  if (!parsed.success) {
    const missingKeys = parsed.error.issues
      .map((issue) => issue.path.join("."))
      .filter(Boolean)
      .join(", ");
    throw new Error(`Invalid Resend environment variables: ${missingKeys}`);
  }

  cachedResendEnv = parsed.data;
  return cachedResendEnv;
}

const googleCalendarEnvSchema = z.object({
  GOOGLE_CALENDAR_ID: z.string().trim().min(1),
  GOOGLE_SERVICE_ACCOUNT_EMAIL: z.email(),
  GOOGLE_PRIVATE_KEY: z.string().trim().min(1),
});

export type GoogleCalendarEnv = {
  GOOGLE_CALENDAR_ID: string;
  GOOGLE_SERVICE_ACCOUNT_EMAIL: string;
  GOOGLE_PRIVATE_KEY: string;
};

let cachedGoogleCalendarEnv: GoogleCalendarEnv | null = null;

export function getGoogleCalendarEnv(): GoogleCalendarEnv {
  if (cachedGoogleCalendarEnv) {
    return cachedGoogleCalendarEnv;
  }

  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY?.trim() ?? "";
  const normalizedPrivateKey = rawPrivateKey.replace(/\\n/g, "\n");

  const parsed = googleCalendarEnvSchema.safeParse({
    GOOGLE_CALENDAR_ID: process.env.GOOGLE_CALENDAR_ID?.trim() ?? "",
    GOOGLE_SERVICE_ACCOUNT_EMAIL:
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "",
    GOOGLE_PRIVATE_KEY: normalizedPrivateKey,
  });

  if (!parsed.success) {
    const missingKeys = parsed.error.issues
      .map((issue) => issue.path.join("."))
      .filter(Boolean)
      .join(", ");
    throw new Error(
      `Invalid Google Calendar environment variables: ${missingKeys}`,
    );
  }

  cachedGoogleCalendarEnv = parsed.data;
  return cachedGoogleCalendarEnv;
}
