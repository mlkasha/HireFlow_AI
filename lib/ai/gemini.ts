import "server-only";
import { GoogleGenAI } from "@google/genai";
import { getGeminiEnv } from "@/lib/env";
import { aiEvaluationOutputSchema } from "@/lib/validators/screening";
import type { AiEvaluationOutput } from "@/lib/validators/screening";
import type { CandidateRow, JobRow } from "@/types/database";

export const GEMINI_SCREENING_MODEL = "gemini-3.5-flash-lite";

const DEFAULT_GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-flash-latest",
  "gemini-3.1-flash-lite",
] as const;

const RETRYABLE_STATUS_CODES = new Set([404, 429, 500, 503]);

const RETRYABLE_MESSAGE_PATTERNS = [
  "unavailable",
  "high demand",
  "resource_exhausted",
  "not_found",
  "timeout",
  "econnreset",
  "fetch failed",
] as const;

const FALLBACK_DELAY_MS = 500;
const MAX_CV_PROMPT_CHARS = 15000;

function getGeminiModelChain(): string[] {
  const candidates = [process.env.GEMINI_MODEL, ...DEFAULT_GEMINI_MODELS];
  const seen = new Set<string>();
  const models: string[] = [];

  for (const candidate of candidates) {
    const trimmed = candidate?.trim() ?? "";
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      models.push(trimmed);
    }
  }

  return models;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function extractNumericStatus(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value)) {
    return value;
  }
  if (typeof value === "string" && /^\d{3}$/.test(value.trim())) {
    return Number(value.trim());
  }
  return null;
}

function isRetryableGeminiError(error: unknown): boolean {
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    const statusCandidates = [
      record.status,
      record.statusCode,
      record.code,
    ];

    for (const candidate of statusCandidates) {
      const numericStatus = extractNumericStatus(candidate);
      if (numericStatus !== null && RETRYABLE_STATUS_CODES.has(numericStatus)) {
        return true;
      }
    }

    if (record.cause && record.cause !== error && isRetryableGeminiError(record.cause)) {
      return true;
    }
  }

  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "";
  const lowerMessage = message.toLowerCase();

  if (/\b(404|429|500|503)\b/.test(lowerMessage)) {
    return true;
  }

  return RETRYABLE_MESSAGE_PATTERNS.some((pattern) =>
    lowerMessage.includes(pattern),
  );
}

function buildScreeningPrompt(job: JobRow, candidate: CandidateRow): string {
  const cvText = (candidate.cv_text ?? "").trim().slice(0, MAX_CV_PROMPT_CHARS);
  const skillsText = job.skills.length > 0 ? job.skills.join(", ") : "None specified";

  return [
    "You are an objective senior technical recruiter evaluating a candidate CV against a job role.",
    "Return strictly a single JSON object with no markdown or extra commentary matching these exact keys:",
    '- "score": integer between 0 and 100 representing overall job fit.',
    '- "reason": concise objective summary (10 to 1000 characters) explaining the score.',
    '- "matched": array of up to 15 matched skills or qualifications found in the CV.',
    '- "gaps": array of up to 15 missing skills, experience gaps, or concerns.',
    '- "questions": array of 3 to 5 tailored technical or behavioral interview questions addressing the CV and gaps.',
    `- "recommended": boolean, true if the candidate meets the minimum passing score (${job.min_score}) and core requirements.`,
    "",
    "JOB DETAILS:",
    `Title: ${job.title}`,
    `Description: ${job.description ?? "Not provided"}`,
    `Required Skills: ${skillsText}`,
    `Minimum Years of Experience: ${job.min_exp}`,
    `Minimum Passing Score: ${job.min_score}`,
    "",
    "CANDIDATE DETAILS:",
    `Name: ${candidate.name}`,
    "CV Text:",
    cvText,
  ].join("\n");
}

function parseRawJson(rawText: string): unknown {
  const trimmed = rawText.trim();
  const unwrapped = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const parsed: unknown = JSON.parse(unwrapped);
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    const record = parsed as Record<string, unknown>;
    if (typeof record.score === "number" && Number.isFinite(record.score)) {
      return {
        ...record,
        score: Math.round(record.score),
      };
    }
  }
  return parsed;
}

export async function evaluateCandidateWithGemini(input: {
  job: JobRow;
  candidate: CandidateRow;
}): Promise<AiEvaluationOutput> {
  const env = getGeminiEnv();
  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  const prompt = buildScreeningPrompt(input.job, input.candidate);
  const models = getGeminiModelChain();

  let lastError: unknown = new Error("No Gemini models available");

  for (let index = 0; index < models.length; index += 1) {
    const model = models[index];

    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const rawText = response.text?.trim() ?? "";
      if (!rawText) {
        throw new Error("Empty response from Gemini API");
      }

      let rawJson: unknown;
      try {
        rawJson = parseRawJson(rawText);
      } catch {
        throw new Error("Gemini API returned invalid JSON");
      }

      const parsed = aiEvaluationOutputSchema.safeParse(rawJson);
      if (!parsed.success) {
        throw new Error("Gemini API response failed schema validation");
      }

      return {
        ...parsed.data,
        recommended: parsed.data.score >= input.job.min_score,
      };
    } catch (error) {
      lastError = error;
      const hasNextModel = index < models.length - 1;
      if (hasNextModel && isRetryableGeminiError(error)) {
        await sleep(FALLBACK_DELAY_MS);
        continue;
      }
      throw error instanceof Error ? error : new Error(String(error));
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}
