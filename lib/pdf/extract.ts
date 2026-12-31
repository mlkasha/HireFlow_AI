import "server-only";
import { extractText } from "unpdf";

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const IGNORED_HEADINGS = new Set([
  "curriculum vitae",
  "resume",
  "cv",
  "profile",
  "summary",
  "biodata",
  "portfolio",
]);

function nameFromFileName(fileName: string): string {
  const baseName = fileName.split(/[/\\]/).pop() ?? "";
  const withoutExt = baseName.replace(/\.pdf$/i, "");
  const tokens = withoutExt
    .replace(/[_-]+/g, " ")
    .replace(/[^a-zA-Z0-9 ]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = tokens.filter(
    (token) => !["cv", "resume", "curriculum", "vitae"].includes(token.toLowerCase()),
  );
  const finalTokens = filtered.length > 0 ? filtered : tokens;

  if (finalTokens.length === 0) {
    return "Unknown Candidate";
  }

  return finalTokens
    .slice(0, 5)
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1).toLowerCase())
    .join(" ");
}

function isLikelyCandidateName(line: string): boolean {
  const cleaned = line.trim();
  if (cleaned.length < 2 || cleaned.length > 60) {
    return false;
  }
  if (IGNORED_HEADINGS.has(cleaned.toLowerCase())) {
    return false;
  }
  if (EMAIL_REGEX.test(cleaned)) {
    return false;
  }
  if (/https?:\/\/|www\.|linkedin\.com|github\.com/i.test(cleaned)) {
    return false;
  }
  if (/\d{3,}/.test(cleaned)) {
    return false;
  }
  const lettersOnly = cleaned.replace(/[^a-zA-Z\s.'-]/g, "").trim();
  if (lettersOnly.length < 2 || lettersOnly.length < cleaned.length * 0.75) {
    return false;
  }
  const words = lettersOnly.split(/\s+/).filter(Boolean);
  return words.length >= 1 && words.length <= 5;
}

export async function extractPdfText(data: Uint8Array): Promise<string> {
  const result = await extractText(data.slice(), { mergePages: true });
  return result.text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/[ ]*\n[ ]*/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function inferCandidateMeta(
  text: string,
  fileName: string,
): { name: string; email: string | null } {
  const emailMatch = text.match(EMAIL_REGEX);
  const email = emailMatch ? emailMatch[0].toLowerCase() : null;

  const firstLines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 6);

  const detectedName = firstLines.find(isLikelyCandidateName);
  const name = detectedName ?? nameFromFileName(fileName);

  return { name, email };
}
