"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import {
  DUMMY_CV_FILES,
  INITIAL_CANDIDATES,
  INITIAL_JOBS,
  type UploadedCvFile,
} from "@/lib/dashboard-data";

type CandidateFilter = "all" | "recommended" | "not_recommended";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = Math.round(bytes / 1024);
  if (kb < 1024) return `${kb} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function JobWorkspaceView() {
  const params = useParams<{ jobId: string }>();
  const jobId = typeof params?.jobId === "string" ? params.jobId : "job-1";

  const baseJob = useMemo(
    () => INITIAL_JOBS.find((j) => j.id === jobId) ?? INITIAL_JOBS[0],
    [jobId]
  );

  const [jobTitle] = useState(baseJob.title);
  const [minScore, setMinScore] = useState(baseJob.minScore);
  const [minExperience, setMinExperience] = useState(baseJob.minExperience);
  const [skills, setSkills] = useState<string[]>(baseJob.skills);

  // Edit criteria modal state
  const [criteriaOpen, setCriteriaOpen] = useState(false);
  const [draftScore, setDraftScore] = useState(String(baseJob.minScore));
  const [draftExp, setDraftExp] = useState(baseJob.minExperience);
  const [draftSkills, setDraftSkills] = useState(baseJob.skills.join(", "));

  // CV upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedCvFile[]>(DUMMY_CV_FILES);

  // AI Screening simulation state
  const [screening, setScreening] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(4);
  const timersRef = useRef<number[]>([]);

  // Candidate filter state
  const [candidateFilter, setCandidateFilter] =
    useState<CandidateFilter>("all");

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const candidates = INITIAL_CANDIDATES;
  const recommendedCount = candidates.filter((c) => c.recommended).length;
  const notRecommendedCount = candidates.length - recommendedCount;
  const pendingCount = candidates.filter(
    (c) => c.status === "Waiting HR Approval"
  ).length;

  const filteredCandidates = useMemo(() => {
    if (candidateFilter === "recommended") {
      return candidates.filter((c) => c.recommended);
    }
    if (candidateFilter === "not_recommended") {
      return candidates.filter((c) => !c.recommended);
    }
    return candidates;
  }, [candidates, candidateFilter]);

  const appendPdfFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const pdfEntries: UploadedCvFile[] = [];
    Array.from(incoming).forEach((file, index) => {
      if (!file.name.toLowerCase().endsWith(".pdf")) return;
      pdfEntries.push({
        id: `upload-${file.name}-${file.size}-${index}`,
        name: file.name,
        size: formatFileSize(file.size),
      });
    });
    if (pdfEntries.length > 0) {
      setFiles((prev) => {
        const existingNames = new Set(prev.map((item) => item.name));
        const unique = pdfEntries.filter(
          (item) => !existingNames.has(item.name)
        );
        return [...prev, ...unique];
      });
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    appendPdfFiles(event.dataTransfer.files);
  };

  const handleLoadDummy = () => {
    setFiles(DUMMY_CV_FILES);
  };

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const handleStartScreening = () => {
    if (files.length === 0 || screening) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setScreening(true);
    setCompletedSteps(0);

    const delays = [450, 1000, 1600, 2150];
    delays.forEach((delay, idx) => {
      const timerId = window.setTimeout(() => {
        setCompletedSteps(idx + 1);
        if (idx === delays.length - 1) {
          setScreening(false);
        }
      }, delay);
      timersRef.current.push(timerId);
    });
  };

  const handleOpenCriteria = () => {
    setDraftScore(String(minScore));
    setDraftExp(minExperience);
    setDraftSkills(skills.join(", "));
    setCriteriaOpen(true);
  };

  const handleSaveCriteria = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedScore = Math.min(100, Math.max(50, Number(draftScore) || 75));
    const parsedSkills = draftSkills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setMinScore(parsedScore);
    setMinExperience(draftExp.trim() || "Min. 1 Year");
    if (parsedSkills.length > 0) setSkills(parsedSkills);
    setCriteriaOpen(false);
  };

  const statusSteps = [
    {
      title: "Loaded job requirements",
      detail: `Checked required skills and ${minScore}% passing score.`,
    },
    {
      title: `Analyzed ${files.length || 3} candidate CVs`,
      detail: "Extracted experience, skills, and identified skill gaps.",
    },
    {
      title: "Ranked candidates & drafted questions",
      detail: "Prepared tailored interview guides for top matches.",
    },
    {
      title: "Checked your Google Calendar",
      detail: "Found 3 available interview slots for this week.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar
        activeMenu="jobs"
        jobsCount={INITIAL_JOBS.length}
        pendingCount={pendingCount}
        jobId={baseJob.id}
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
              href="/dashboard"
              className="hover:text-on-surface transition-colors"
            >
              Job Openings
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-on-surface">{jobTitle}</span>
          </nav>

          {/* Job Header Card */}
          <section className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-[22px] sm:text-[24px] font-extrabold tracking-[-0.025em] text-on-surface leading-tight">
                  {jobTitle}
                </h1>
                <span className="inline-flex rounded-full bg-success-bg px-2.5 py-0.5 text-[11px] font-bold text-on-success-bg">
                  {baseJob.status}
                </span>
                <span className="inline-flex rounded-full bg-sky-accent px-2.5 py-0.5 text-[11px] font-bold text-on-sky-accent tabular-nums">
                  Min. Score: {minScore}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex rounded-full bg-surface-alt border border-border-subtle/80 px-3 py-1 text-[11.5px] font-semibold text-on-surface"
                  >
                    {skill}
                  </span>
                ))}
                <span className="inline-flex rounded-full bg-[#EEFCCB] border border-primary-accent/70 px-3 py-1 text-[11.5px] font-bold text-on-primary-accent">
                  {minExperience}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenCriteria}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-[12.5px] font-bold text-on-surface hover:bg-surface-alt transition-colors shrink-0 w-fit cursor-pointer"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
                <circle cx="9" cy="6" r="2" fill="white" />
                <circle cx="15" cy="12" r="2" fill="white" />
                <circle cx="11" cy="18" r="2" fill="white" />
              </svg>
              <span>Edit Criteria</span>
            </button>
          </section>

          {/* Middle 2-Column Section */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: Batch CV Upload */}
            <article className="lg:col-span-7 rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
              <div>
                <h2 className="text-[18px] font-bold tracking-tight text-on-surface">
                  Batch CV Upload
                </h2>
                <p className="mt-1 text-[13px] text-on-surface-muted">
                  Upload PDF resumes to start automatic AI screening.
                </p>
              </div>

              {/* Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? "border-royal-blue bg-sky-accent/35"
                    : "border-border-subtle bg-surface-alt/55 hover:border-royal-blue/50 hover:bg-sky-accent/15"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    appendPdfFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
                <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M12 18v-6" />
                    <path d="m9.5 14.5 2.5-2.5 2.5 2.5" />
                  </svg>
                </span>
                <p className="mt-3 text-[13.5px] font-bold text-on-surface">
                  Drag &amp; drop PDF CVs here, or click to browse
                </p>
                <p className="mt-1 text-[12px] text-on-surface-muted">
                  PDF format up to 10MB per resume
                </p>
              </div>

              {/* Helper Bar */}
              <div className="rounded-xl bg-sky-accent/55 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-bold text-on-surface">
                  Testing the app?
                </span>
                <button
                  type="button"
                  onClick={handleLoadDummy}
                  className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-[12px] font-bold text-on-surface hover:bg-surface-alt transition-colors cursor-pointer"
                >
                  Load 3 Dummy CVs
                </button>
              </div>

              {/* Uploaded File List */}
              <ul className="space-y-2 flex-1">
                {files.length === 0 ? (
                  <li className="rounded-xl border border-dashed border-border-subtle px-4 py-4 text-center text-[12.5px] text-on-surface-muted">
                    No PDFs uploaded yet. Drag files above or click{" "}
                    <strong className="text-on-surface">Load 3 Dummy CVs</strong>.
                  </li>
                ) : (
                  files.map((file) => (
                    <li
                      key={file.id}
                      className="group rounded-xl border border-border-subtle/80 bg-surface-alt/50 px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-royal-blue-deep shrink-0"
                          aria-hidden="true"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6" />
                          <path d="M8 13h8M8 17h5" />
                        </svg>
                        <span className="text-[12.5px] font-semibold text-on-surface truncate">
                          {file.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[12px] text-on-surface-muted tabular-nums">
                          {file.size}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(file.id)}
                          aria-label={`Remove ${file.name}`}
                          className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-on-surface-muted hover:text-on-error-bg transition-opacity cursor-pointer"
                        >
                          <svg
                            width="14"
                            height="14"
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
                    </li>
                  ))
                )}
              </ul>

              {/* Start AI Screening Button */}
              <button
                type="button"
                disabled={files.length === 0 || screening}
                onClick={handleStartScreening}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary-accent text-on-primary-accent py-3 px-5 text-[13.5px] font-bold hover:scale-[1.01] active:scale-[0.99] transition-transform disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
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
                <span>
                  {screening ? "Running AI Screening..." : "Start AI Screening"}
                </span>
              </button>
            </article>

            {/* Right: AI Screening Status */}
            <article className="lg:col-span-5 rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep shrink-0">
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
                    <h2 className="text-[17px] font-bold tracking-tight text-on-surface truncate">
                      AI Screening Status
                    </h2>
                  </div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold whitespace-nowrap shrink-0 ${
                      screening
                        ? "bg-warning-bg text-on-warning-bg"
                        : "bg-success-bg text-on-success-bg"
                    }`}
                  >
                    {screening ? "Screening..." : "Ready for Review"}
                  </span>
                </div>

                {/* 4 Progress Steps */}
                <ol className="space-y-4">
                  {statusSteps.map((step, index) => {
                    const isDone = index < completedSteps;
                    const isActive = screening && index === completedSteps;
                    return (
                      <li key={step.title} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full shrink-0 ${
                            isDone
                              ? "text-on-surface"
                              : isActive
                              ? "text-royal-blue animate-pulse"
                              : "text-on-surface-muted/40"
                          }`}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="9" />
                            {isDone && <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />}
                          </svg>
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[13.5px] font-bold leading-snug ${
                              isDone || isActive
                                ? "text-on-surface"
                                : "text-on-surface-muted"
                            }`}
                          >
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-[12.5px] leading-snug text-on-surface-muted">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Waiting for Approval Callout */}
              <div className="rounded-2xl border border-primary-accent bg-[#EEFCCB] p-4 flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-on-surface shrink-0">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M10 9v6" />
                    <path d="M14 9v6" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold italic text-on-surface">
                    {screening
                      ? "Autonomous agent running..."
                      : "Waiting for your approval"}
                  </p>
                  <p className="mt-0.5 text-[12.5px] italic leading-relaxed text-on-surface/80">
                    {screening
                      ? "Parsing PDF resumes, scoring criteria, and checking calendar slots."
                      : "Review top candidates below before sending any calendar invites."}
                  </p>
                </div>
              </div>
            </article>
          </section>

          {/* Bottom Full-Width: Ranked Candidates Table */}
          <section className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4">
              <h2 className="text-[18px] font-bold tracking-tight text-on-surface">
                Ranked Candidates ({candidates.length})
              </h2>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Filter ranked candidates"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={candidateFilter === "all"}
                  onClick={() => setCandidateFilter("all")}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    candidateFilter === "all"
                      ? "bg-midnight-navy text-white"
                      : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  All ({candidates.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={candidateFilter === "recommended"}
                  onClick={() => setCandidateFilter("recommended")}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    candidateFilter === "recommended"
                      ? "bg-midnight-navy text-white"
                      : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  Recommended ({recommendedCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={candidateFilter === "not_recommended"}
                  onClick={() => setCandidateFilter("not_recommended")}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    candidateFilter === "not_recommended"
                      ? "bg-midnight-navy text-white"
                      : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  Not Recommended ({notRecommendedCount})
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-subtle text-[11px] font-bold uppercase tracking-[0.06em] text-on-surface-muted">
                    <th className="py-3 pr-4">Candidate</th>
                    <th className="py-3 px-4">Match Score</th>
                    <th className="py-3 px-4">Matched Skills &amp; Gaps</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle/75">
                  {filteredCandidates.map((candidate) => (
                    <tr
                      key={candidate.id}
                      className="hover:bg-surface-alt/40 transition-colors"
                    >
                      <td className="py-4 pr-4 align-middle">
                        <p className="text-[14px] font-bold text-on-surface leading-snug">
                          {candidate.name}
                        </p>
                        <p className="text-[12px] text-on-surface-muted mt-0.5">
                          {candidate.email}
                        </p>
                      </td>

                      <td className="py-4 px-4 align-middle">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-[13px] font-extrabold tabular-nums ${
                            candidate.recommended
                              ? "bg-success-bg text-on-success-bg"
                              : "bg-error-bg text-on-error-bg"
                          }`}
                        >
                          {candidate.matchScore}%
                        </span>
                      </td>

                      <td className="py-4 px-4 align-middle">
                        <div className="flex flex-wrap gap-1.5 max-w-[300px]">
                          {candidate.matchedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex rounded-full bg-success-bg px-2.5 py-0.5 text-[11px] font-bold text-on-success-bg"
                            >
                              {skill}
                            </span>
                          ))}
                          {candidate.skillGaps.map((gap) => (
                            <span
                              key={gap.label}
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                gap.severity === "warning"
                                  ? "bg-warning-bg text-on-warning-bg"
                                  : "bg-error-bg text-on-error-bg"
                              }`}
                            >
                              {gap.label}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-4 align-middle">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-[11.5px] font-bold leading-tight text-center ${
                            candidate.recommended
                              ? "bg-warning-bg text-on-warning-bg"
                              : "bg-surface-alt border border-border-subtle text-on-surface-muted"
                          }`}
                        >
                          {candidate.status}
                        </span>
                      </td>

                      <td className="py-4 pl-4 align-middle text-right">
                        <Link
                          href={`/jobs/${baseJob.id}/review/${candidate.id}`}
                          className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-[12px] font-bold leading-tight transition-all whitespace-nowrap ${
                            candidate.recommended
                              ? "bg-primary-accent text-on-primary-accent hover:scale-[1.02] active:scale-[0.98]"
                              : "bg-surface border border-border-subtle text-on-surface hover:bg-surface-alt"
                          }`}
                        >
                          {candidate.recommended
                            ? "Review & Schedule →"
                            : "Override & Review"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {/* Edit Criteria Modal */}
      {criteriaOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-navy/45 backdrop-blur-xs p-4"
          onClick={() => setCriteriaOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-criteria-title"
        >
          <div
            className="w-full max-w-md rounded-[24px] border border-border-subtle bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="edit-criteria-title"
                  className="text-lg font-extrabold tracking-tight text-on-surface"
                >
                  Edit Screening Criteria
                </h2>
                <p className="mt-0.5 text-xs text-on-surface-muted">
                  Update requirements for {jobTitle}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCriteriaOpen(false)}
                aria-label="Close modal"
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

            <form onSubmit={handleSaveCriteria} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="criteria-score"
                    className="block text-xs font-semibold text-on-surface mb-1.5"
                  >
                    Min. Score (%)
                  </label>
                  <input
                    id="criteria-score"
                    type="number"
                    min={50}
                    max={100}
                    value={draftScore}
                    onChange={(e) => setDraftScore(e.target.value)}
                    className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="criteria-exp"
                    className="block text-xs font-semibold text-on-surface mb-1.5"
                  >
                    Experience
                  </label>
                  <input
                    id="criteria-exp"
                    type="text"
                    value={draftExp}
                    onChange={(e) => setDraftExp(e.target.value)}
                    placeholder="Min. 1 Year"
                    className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="criteria-skills"
                  className="block text-xs font-semibold text-on-surface mb-1.5"
                >
                  Required Skills (comma separated)
                </label>
                <input
                  id="criteria-skills"
                  type="text"
                  value={draftSkills}
                  onChange={(e) => setDraftSkills(e.target.value)}
                  placeholder="TypeScript, Next.js, Tailwind CSS"
                  className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCriteriaOpen(false)}
                  className="rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-on-surface hover:bg-surface-alt cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-primary-accent px-5 py-2 text-xs font-bold text-on-primary-accent hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  Save Criteria
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
