import "server-only";
import { Resend } from "resend";
import { getInterviewIntegrationMode, getResendEnv } from "@/lib/env";

export type SendInterviewEmailInput = {
  to: string;
  candidateName: string;
  jobTitle: string;
  subject: string;
  draft: string;
  slotIso: string;
  eventUrl: string | null;
  meetUrl: string | null;
};

export type SendInterviewEmailResult = {
  email_id: string;
  recipient: string;
  original_recipient: string;
  mode: "live" | "mock";
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInterviewSlot(slotIso: string): { wib: string; utc: string } {
  const date = new Date(slotIso);
  const wibFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const utcFormatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return {
    wib: `${wibFormatter.format(date)} WIB`,
    utc: `${utcFormatter.format(date)} UTC`,
  };
}

export async function sendInterviewInvitationEmail(
  input: SendInterviewEmailInput,
): Promise<SendInterviewEmailResult> {
  if (getInterviewIntegrationMode() === "mock") {
    return {
      email_id: `mock_email_${crypto.randomUUID()}`,
      recipient: input.to,
      original_recipient: input.to,
      mode: "mock",
    };
  }

  const env = getResendEnv();
  const resend = new Resend(env.RESEND_API_KEY);
  const recipient = env.RESEND_TEST_TO_EMAIL ?? input.to;
  const isRedirected = Boolean(
    env.RESEND_TEST_TO_EMAIL && env.RESEND_TEST_TO_EMAIL !== input.to,
  );

  const formattedSlot = formatInterviewSlot(input.slotIso);

  const textLines: string[] = [];
  if (isRedirected) {
    textLines.push(
      `[Test Mode Redirect — Original Recipient: ${input.to}]`,
      "",
    );
  }
  textLines.push(
    input.draft,
    "",
    "Interview Details:",
    `Candidate: ${input.candidateName}`,
    `Role: ${input.jobTitle}`,
    `Schedule (WIB): ${formattedSlot.wib}`,
    `Schedule (UTC): ${formattedSlot.utc}`,
  );
  if (input.meetUrl) {
    textLines.push(`Google Meet: ${input.meetUrl}`);
  }
  if (input.eventUrl) {
    textLines.push(`Google Calendar: ${input.eventUrl}`);
  }

  const escapedCandidateName = escapeHtml(input.candidateName);
  const escapedJobTitle = escapeHtml(input.jobTitle);
  const escapedDraftHtml = escapeHtml(input.draft).replace(/\r?\n/g, "<br />");
  const escapedOriginalTo = escapeHtml(input.to);
  const escapedWib = escapeHtml(formattedSlot.wib);
  const escapedUtc = escapeHtml(formattedSlot.utc);

  const redirectBanner = isRedirected
    ? `<p style="padding:10px 12px;background:#fef3c7;border:1px solid #f59e0b;border-radius:6px;font-size:13px;"><strong>Test Mode Redirect:</strong> Original recipient is ${escapedOriginalTo}</p>`
    : "";

  const meetItem = input.meetUrl
    ? `<li><strong>Google Meet:</strong> <a href="${escapeHtml(input.meetUrl)}">${escapeHtml(input.meetUrl)}</a></li>`
    : "";
  const calendarItem = input.eventUrl
    ? `<li><strong>Google Calendar:</strong> <a href="${escapeHtml(input.eventUrl)}">${escapeHtml(input.eventUrl)}</a></li>`
    : "";

  const html = [
    `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a;max-width:600px;">`,
    redirectBanner,
    `<p>${escapedDraftHtml}</p>`,
    `<hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />`,
    `<h3 style="margin:0 0 8px 0;font-size:15px;">Interview Details</h3>`,
    `<ul style="padding-left:18px;margin:0;">`,
    `<li><strong>Candidate:</strong> ${escapedCandidateName}</li>`,
    `<li><strong>Role:</strong> ${escapedJobTitle}</li>`,
    `<li><strong>Schedule (WIB):</strong> ${escapedWib}</li>`,
    `<li><strong>Schedule (UTC):</strong> ${escapedUtc}</li>`,
    meetItem,
    calendarItem,
    `</ul>`,
    `</div>`,
  ].join("");

  const { data, error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: [recipient],
    subject: input.subject,
    text: textLines.join("\n"),
    html,
  });

  if (error || !data?.id) {
    throw new Error(
      `Failed to send interview invitation email: ${error?.message ?? "Missing email id"}`,
    );
  }

  return {
    email_id: data.id,
    recipient,
    original_recipient: input.to,
    mode: "live",
  };
}
