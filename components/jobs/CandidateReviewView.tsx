"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import { CANDIDATE_REVIEWS, INITIAL_JOBS } from "@/lib/dashboard-data";

type DecisionStatus = "pending" | "approved" | "rejected";

function buildEmailBody(
  candidateName: string,
  jobTitle: string,
  slotLabel: string
): string {
  return `Hi ${candidateName},

Thank you for applying for the ${jobTitle} role at PT Inovasi Digital. We were impressed by your TypeScript and Next.js portfolio and would love to invite you to an interview on ${slotLabel}.

Please let us know if this time works for you.

Best regards,
HR Team — PT Inovasi Digital`;
}

export default function CandidateReviewView() {
  const params = useParams<{ jobId: string; candidateId: string }>();
  const jobId = typeof params?.jobId === "string" ? params.jobId : "job-1";
  const candidateId =
    typeof params?.candidateId === "string" ? params.candidateId : "cand-1";

  const job = useMemo(
    () => INITIAL_JOBS.find((j) => j.id === jobId) ?? INITIAL_JOBS[0],
    [jobId]
  );

  const candidate = useMemo(
    () =>
      CANDIDATE_REVIEWS.find((c) => c.id === candidateId) ??
      CANDIDATE_REVIEWS[0],
    [candidateId]
  );

  const defaultSlot =
    candidate.proposedSlots.find((s) => s.recommended) ??
    candidate.proposedSlots[0];

  const [selectedSlotId, setSelectedSlotId] = useState(defaultSlot.id);
  const [autoMeet, setAutoMeet] = useState(true);
  const [subject, setSubject] = useState(
    `Interview Invitation: ${job.title} – PT Inovasi Digital`
  );
  const [emailBody, setEmailBody] = useState(() =>
    buildEmailBody(candidate.name, job.title, defaultSlot.label)
  );
  const [decision, setDecision] = useState<DecisionStatus>("pending");
  const [pdfOpen, setPdfOpen] = useState(false);

  const selectedSlot =
    candidate.proposedSlots.find((s) => s.id === selectedSlotId) ?? defaultSlot;

  const handleSelectSlot = (slotId: string) => {
    setSelectedSlotId(slotId);
    const nextSlot = candidate.proposedSlots.find((s) => s.id === slotId);
    if (nextSlot) {
      setEmailBody(buildEmailBody(candidate.name, job.title, nextSlot.label));
    }
  };

  // SVG radial score ring math
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference * (1 - Math.min(100, Math.max(0, candidate.matchScore)) / 100);
  const ringColor = candidate.recommended ? "#15803D" : "#B91C1C";
  const ringTrack = candidate.recommended ? "#DCFCE7" : "#FEE2E2";

  const pendingCount = decision === "pending" ? 2 : 1;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar
        activeMenu="approval"
        jobsCount={INITIAL_JOBS.length}
        pendingCount={pendingCount}
        jobId={job.id}
      />

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="max-w-[1160px] mx-auto space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-on-surface-muted"
          >
            <Link
              href="/dashboard"
              className="hover:text-on-surface transition-colors"
            >
              Dashboard
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/jobs/${job.id}`}
              className="hover:text-on-surface transition-colors"
            >
              {job.title}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-on-surface">
              Review: {candidate.name}
            </span>
          </nav>

          {/* Top Status Banner */}
          {decision === "pending" && (
            <section className="rounded-[20px] border border-primary-accent bg-[#EEFCCB] px-5 py-4 flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-accent text-on-primary-accent shrink-0">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <div className="min-w-0">
                <h1 className="text-[14.5px] font-extrabold text-on-surface leading-snug">
                  Human-in-the-Loop Approval Required
                </h1>
                <p className="mt-0.5 text-[12.5px] italic text-on-surface/85 leading-relaxed">
                  AI Agent is paused. No Google Calendar event or email has been
                  sent yet. Review the details below and click Approve to
                  execute.
                </p>
              </div>
            </section>
          )}

          {decision === "approved" && (
            <section className="rounded-[20px] border border-emerald-300 bg-success-bg px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-on-success-bg text-white shrink-0">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <h1 className="text-[14.5px] font-extrabold text-on-success-bg leading-snug">
                    Interview Approved &amp; Invite Executed (Demo Preview)
                  </h1>
                  <p className="mt-0.5 text-[12.5px] text-on-success-bg/90">
                    Scheduled for <strong>{selectedSlot.label}</strong>
                    {autoMeet ? " with Google Meet link" : ""} and email draft
                    queued for {candidate.email}.
                  </p>
                </div>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-full bg-on-success-bg px-4 py-2 text-[12px] font-bold text-white hover:opacity-90 shrink-0 w-fit"
              >
                Back to Dashboard
              </Link>
            </section>
          )}

          {decision === "rejected" && (
            <section className="rounded-[20px] border border-red-200 bg-error-bg px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h1 className="text-[14.5px] font-extrabold text-on-error-bg leading-snug">
                  Candidate Marked as Rejected
                </h1>
                <p className="mt-0.5 text-[12.5px] text-on-error-bg/90">
                  No calendar invite or email was sent to {candidate.name}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDecision("pending")}
                className="inline-flex items-center justify-center rounded-full border border-red-300 bg-surface px-4 py-2 text-[12px] font-bold text-on-error-bg hover:bg-surface-alt shrink-0 w-fit cursor-pointer"
              >
                Undo Rejection
              </button>
            </section>
          )}

          {/* Main 2-Column Layout */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Left Column: Candidate Summary & Interview Questions */}
            <div className="xl:col-span-7 space-y-5">
              {/* Candidate Card */}
              <article className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-midnight-navy text-[15px] font-extrabold text-white shrink-0">
                      {candidate.initials}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.025em] text-on-surface leading-tight">
                        {candidate.name}
                      </h2>
                      <p className="mt-0.5 text-[13px] text-on-surface-muted truncate">
                        {candidate.email}
                      </p>
                      <button
                        type="button"
                        onClick={() => setPdfOpen(true)}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-[12px] font-bold text-on-surface hover:bg-surface-alt transition-colors cursor-pointer"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                          <path d="M8 13h8M8 17h5" />
                        </svg>
                        <span>View Original PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* Radial Match Score Ring */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="relative h-24 w-24">
                      <svg
                        viewBox="0 0 96 96"
                        className="h-24 w-24 -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke={ringTrack}
                          strokeWidth="7"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke={ringColor}
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[22px] font-extrabold tracking-tight text-on-surface tabular-nums">
                        {candidate.matchScore}%
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold whitespace-nowrap ${
                        candidate.recommended
                          ? "bg-success-bg text-on-success-bg"
                          : "bg-error-bg text-on-error-bg"
                      }`}
                    >
                      {candidate.recommended
                        ? "Recommended by AI"
                        : "Not Recommended"}
                    </span>
                  </div>
                </div>

                {/* AI Reasoning Summary */}
                <div className="mt-5 rounded-2xl border border-border-subtle/75 bg-surface-alt/70 p-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-royal-blue-deep">
                    AI Reasoning Summary
                  </p>
                  <p className="mt-2 text-[13.5px] italic leading-relaxed text-on-surface">
                    {candidate.reasoningSummary}
                  </p>
                </div>

                {/* Skills vs Gaps */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-on-surface-muted">
                      Matched Skills
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {candidate.matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex rounded-full bg-success-bg px-3 py-1 text-[11.5px] font-bold text-on-success-bg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-on-surface-muted">
                      Skill Gaps
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {candidate.skillGaps.map((gap) => (
                        <span
                          key={gap.label}
                          className={`inline-flex rounded-full px-3 py-1 text-[11.5px] font-bold ${
                            gap.severity === "critical"
                              ? "bg-error-bg text-on-error-bg"
                              : "bg-warning-bg text-on-warning-bg"
                          }`}
                        >
                          {gap.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>

              {/* AI-Generated Interview Questions Card */}
              <article className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep shrink-0">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9.5 3L11.2 7.8L16 9.5L11.2 11.2L9.5 16L7.8 11.2L3 9.5L7.8 7.8L9.5 3Z" />
                      <path d="M17.5 13L18.4 15.6L21 16.5L18.4 17.4L17.5 20L16.6 17.4L14 16.5L16.6 15.6L17.5 13Z" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-[17.5px] font-bold tracking-tight text-on-surface leading-snug">
                      AI-Generated Interview Questions
                    </h2>
                    <p className="mt-0.5 text-[12.5px] text-on-surface-muted">
                      Tailored specifically to probe CV gaps and verify core
                      skills.
                    </p>
                  </div>
                </div>

                <ol className="mt-4 space-y-3">
                  {candidate.interviewQuestions.map((question, idx) => (
                    <li
                      key={question}
                      className="rounded-2xl border border-border-subtle/75 bg-surface-alt/70 p-4 flex items-start gap-3"
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-midnight-navy text-[11.5px] font-bold text-white shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-[13.5px] italic leading-relaxed text-on-surface">
                        &ldquo;{question}&rdquo;
                      </p>
                    </li>
                  ))}
                </ol>
              </article>
            </div>

            {/* Right Column: Action Panel (Proposed Slots + Email Draft + Approve) */}
            <aside className="xl:col-span-5 rounded-[24px] border-2 border-midnight-navy bg-surface p-5 sm:p-6 shadow-[0_16px_38px_-24px_rgba(15,23,42,0.35)] space-y-5">
              {/* Slots Section */}
              <div>
                <div className="flex items-center gap-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-royal-blue-deep shrink-0"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                  <h2 className="text-[17px] font-bold tracking-tight text-on-surface">
                    Proposed Available Slots
                  </h2>
                </div>
                <span className="mt-2 inline-flex rounded-full bg-sky-accent px-2.5 py-0.5 text-[11px] font-bold text-on-sky-accent">
                  Read-Only Sync
                </span>

                <div
                  className="mt-3.5 space-y-2.5"
                  role="radiogroup"
                  aria-label="Interview time slots"
                >
                  {candidate.proposedSlots.map((slot) => {
                    const isSelected = slot.id === selectedSlotId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectSlot(slot.id)}
                        className={`w-full text-left rounded-2xl px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? "border-2 border-midnight-navy bg-sky-accent/40"
                            : "border border-border-subtle bg-surface hover:bg-surface-alt"
                        }`}
                      >
                        <span className="text-[12.5px] font-bold text-on-surface leading-snug">
                          {slot.label}
                        </span>
                        {slot.recommended && (
                          <span className="rounded-full bg-primary-accent px-2.5 py-0.5 text-[11px] font-bold text-on-primary-accent shrink-0">
                            Recommended
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Auto-generate Google Meet toggle */}
                <label className="mt-3.5 inline-flex items-center gap-2.5 text-[13px] font-semibold text-on-surface cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoMeet}
                    onChange={(e) => setAutoMeet(e.target.checked)}
                    className="sr-only peer"
                  />
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border-subtle bg-surface peer-checked:bg-midnight-navy peer-checked:border-midnight-navy text-white transition-colors">
                    {autoMeet && (
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    )}
                  </span>
                  <span>Auto-generate Google Meet link</span>
                </label>
              </div>

              <hr className="border-border-subtle" />

              {/* Editable Email Invitation Draft */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15px] font-bold leading-snug text-on-surface">
                    Editable Email Invitation Draft
                  </h3>
                  <span className="text-[11.5px] font-medium text-on-surface-muted shrink-0">
                    Resend API
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="invite-subject"
                    className="block text-[11.5px] font-semibold text-on-surface-muted mb-1"
                  >
                    Subject
                  </label>
                  <input
                    id="invite-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-border-subtle bg-surface-alt/70 px-3.5 py-2 text-[12.5px] text-on-surface focus:border-royal-blue focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="invite-body"
                    className="block text-[11.5px] font-semibold text-on-surface-muted mb-1"
                  >
                    Email Body
                  </label>
                  <textarea
                    id="invite-body"
                    rows={5}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="w-full rounded-xl border border-border-subtle bg-surface-alt/70 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-on-surface focus:border-royal-blue focus:outline-none resize-y"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  disabled={decision === "approved"}
                  onClick={() => setDecision("approved")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary-accent text-on-primary-accent py-3 px-4 text-[13.5px] font-bold hover:scale-[1.01] active:scale-[0.99] transition-transform disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
                  </svg>
                  <span>
                    {decision === "approved"
                      ? "Invite Executed"
                      : "Approve & Execute Invite"}
                  </span>
                </button>

                <p className="text-center text-[11.5px] leading-relaxed text-on-surface-muted px-2">
                  Clicking Approve triggers{" "}
                  <code className="font-mono font-semibold text-on-surface">
                    execute_interview_invite()
                  </code>{" "}
                  via Google Calendar &amp; Resend API.
                </p>

                <button
                  type="button"
                  disabled={decision === "rejected"}
                  onClick={() => setDecision("rejected")}
                  className="w-full inline-flex items-center justify-center rounded-full border border-error-bg bg-surface py-2.5 px-4 text-[12.5px] font-bold text-on-error-bg hover:bg-error-bg/40 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {decision === "rejected"
                    ? "Candidate Rejected"
                    : "Reject Candidate"}
                </button>
              </div>
            </aside>
          </section>
        </div>
      </main>

      {/* Lightweight Original PDF Preview Modal */}
      {pdfOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-navy/50 backdrop-blur-xs p-4"
          onClick={() => setPdfOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-preview-title"
        >
          <div
            className="w-full max-w-lg rounded-[24px] border border-border-subtle bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="pdf-preview-title"
                  className="text-base font-extrabold text-on-surface"
                >
                  {candidate.cvFileName}
                </h2>
                <p className="mt-0.5 text-xs text-on-surface-muted">
                  Extracted CV preview (demo data)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPdfOpen(false)}
                aria-label="Close PDF preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-on-surface-muted hover:text-on-surface cursor-pointer"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-border-subtle bg-surface-alt p-5 space-y-3 text-[13px] leading-relaxed">
              <div>
                <p className="font-extrabold text-[15px] text-on-surface">
                  {candidate.name}
                </p>
                <p className="text-xs text-on-surface-muted">
                  {candidate.email} • Applicant for {job.title}
                </p>
              </div>
              <hr className="border-border-subtle" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-muted">
                  Verified Skills
                </p>
                <p className="mt-1 text-on-surface">
                  {candidate.matchedSkills.join(", ")}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-muted">
                  AI Extraction Notes
                </p>
                <p className="mt-1 text-on-surface-muted">
                  {candidate.reasoningSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
