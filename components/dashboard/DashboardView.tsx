"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import {
  INITIAL_JOBS,
  INITIAL_PENDING_APPROVALS,
  RECENT_AGENT_LOGS,
  type JobOpening,
} from "@/lib/dashboard-data";

type JobFilter = "all" | "open" | "closed";

export default function DashboardView() {
  const [jobs, setJobs] = useState<JobOpening[]>(INITIAL_JOBS);
  const [pendingApprovals] = useState(INITIAL_PENDING_APPROVALS);
  const [searchQuery, setSearchQuery] = useState("");
  const [jobFilter, setJobFilter] = useState<JobFilter>("all");
  const [createOpen, setCreateOpen] = useState(false);

  // New job form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"Tech" | "Design">("Tech");
  const [newMinScore, setNewMinScore] = useState("75");
  const [newSkills, setNewSkills] = useState("TypeScript, React");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesFilter =
        jobFilter === "all" ||
        (jobFilter === "open" && job.status === "Open") ||
        (jobFilter === "closed" && job.status === "Closed");

      const matchesSearch =
        normalizedQuery.length === 0 ||
        job.title.toLowerCase().includes(normalizedQuery) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(normalizedQuery)
        );

      return matchesFilter && matchesSearch;
    });
  }, [jobs, jobFilter, normalizedQuery]);

  const filteredApprovals = useMemo(() => {
    if (normalizedQuery.length === 0) return pendingApprovals;
    return pendingApprovals.filter(
      (item) =>
        item.candidateName.toLowerCase().includes(normalizedQuery) ||
        item.jobTitle.toLowerCase().includes(normalizedQuery)
    );
  }, [pendingApprovals, normalizedQuery]);

  const activeJobsCount = jobs.filter((j) => j.status === "Open").length;
  const techCount = jobs.filter(
    (j) => j.status === "Open" && j.category === "Tech"
  ).length;
  const designCount = jobs.filter(
    (j) => j.status === "Open" && j.category === "Design"
  ).length;
  const totalCvsScreened = jobs.reduce((sum, j) => sum + j.cvsUploaded, 0);

  const handleCreateJob = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;

    const skills = newSkills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedScore = Math.min(100, Math.max(50, Number(newMinScore) || 75));

    const newJob: JobOpening = {
      id: `job-${jobs.length + 1}`,
      title,
      category: newCategory,
      status: "Open",
      minScore: parsedScore,
      minExperience: "Min. 1 Year",
      skills: skills.length > 0 ? skills : ["Communication"],
      cvsUploaded: 0,
      recommended: 0,
      extraStat: "0 Pending",
    };

    setJobs((prev) => [newJob, ...prev]);
    setNewTitle("");
    setNewMinScore("75");
    setNewSkills("");
    setCreateOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar
        activeMenu="dashboard"
        jobsCount={activeJobsCount}
        pendingCount={pendingApprovals.length}
      />

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="max-w-[1160px] mx-auto space-y-6">
          {/* Header Row */}
          <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-[24px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-on-surface leading-tight">
                HR Recruitment Dashboard
              </h1>
              <p className="mt-1 text-[13.5px] text-on-surface-muted">
                Manage active job openings and monitor autonomous AI screening.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-muted"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jobs or candidates..."
                  aria-label="Search jobs or candidates"
                  className="w-full sm:w-[240px] rounded-full border border-border-subtle bg-surface pl-9 pr-4 py-2 text-[13px] text-on-surface placeholder:text-on-surface-muted/75 focus:border-royal-blue focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary-accent text-on-primary-accent px-5 py-2 text-[13px] font-bold hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer shrink-0"
              >
                <span className="text-[15px] leading-none">+</span>
                <span>Create New Job</span>
              </button>
            </div>
          </header>

          {/* 4 KPI Stat Cards */}
          <section
            aria-label="Recruitment summary metrics"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5"
          >
            {/* Card 1: Active Job Openings */}
            <article className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 flex flex-col justify-between min-h-[172px] shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[13px] font-semibold leading-snug text-on-surface-muted max-w-[110px]">
                  Active Job Openings
                </h2>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep shrink-0">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[36px] font-extrabold leading-none tracking-tight text-on-surface tabular-nums">
                  {activeJobsCount}
                </p>
                <p className="mt-3 text-[12.5px] text-on-surface-muted">
                  {techCount} Tech, {designCount} Design
                </p>
              </div>
            </article>

            {/* Card 2: Total CVs Screened */}
            <article className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 flex flex-col justify-between min-h-[172px] shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[13px] font-semibold leading-snug text-on-surface-muted">
                  Total CVs Screened
                </h2>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep shrink-0">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M8 13h8M8 17h5" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[36px] font-extrabold leading-none tracking-tight text-on-surface tabular-nums">
                  {totalCvsScreened}
                </p>
                <p className="mt-3 text-[12.5px] text-on-surface-muted">
                  +8 today by AI Agent
                </p>
              </div>
            </article>

            {/* Card 3: Waiting HR Approval (Lime Highlight) */}
            <article className="rounded-[22px] border border-primary-accent/90 bg-[#EEFCCB] p-5 flex flex-col justify-between min-h-[172px]">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[13px] font-semibold leading-snug text-on-surface">
                  Waiting HR Approval
                </h2>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-accent text-on-primary-accent shrink-0">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[36px] font-extrabold leading-none tracking-tight text-on-surface tabular-nums">
                  {pendingApprovals.length}
                </p>
                <p className="mt-2.5 text-[12.5px] leading-snug text-on-surface/85">
                  Ready for Human-in-the-Loop review
                </p>
                <Link
                  href="/jobs/job-1/review/cand-1"
                  className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-bold text-on-surface underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  <span>Review now →</span>
                </Link>
              </div>
            </article>

            {/* Card 4: Interviews Scheduled (Dark Navy) */}
            <article className="rounded-[22px] bg-midnight-navy text-on-midnight-navy p-5 flex flex-col justify-between min-h-[172px] shadow-[0_14px_30px_-20px_rgba(15,23,42,0.5)]">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[13px] font-semibold leading-snug text-white/90 max-w-[110px]">
                  Interviews Scheduled
                </h2>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-surface-elevated text-primary-accent shrink-0">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                    <path d="m9.5 15.5 1.8 1.8 3.5-3.6" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[36px] font-extrabold leading-none tracking-tight text-white tabular-nums">
                  5
                </p>
                <p className="mt-3 text-[12.5px] leading-snug text-white/75">
                  Synced via Google Calendar
                </p>
              </div>
            </article>
          </section>

          {/* Active Job Openings Section */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-[19px] font-bold tracking-tight text-on-surface">
                Active Job Openings
              </h2>

              <div
                className="inline-flex items-center gap-1.5"
                role="tablist"
                aria-label="Filter job openings"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={jobFilter === "all"}
                  onClick={() => setJobFilter("all")}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    jobFilter === "all"
                      ? "bg-midnight-navy text-white"
                      : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  All ({jobs.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={jobFilter === "open"}
                  onClick={() => setJobFilter("open")}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    jobFilter === "open"
                      ? "bg-midnight-navy text-white"
                      : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  Open
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={jobFilter === "closed"}
                  onClick={() => setJobFilter("closed")}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    jobFilter === "closed"
                      ? "bg-midnight-navy text-white"
                      : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                  }`}
                >
                  Closed
                </button>
              </div>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="rounded-[22px] border border-dashed border-border-subtle bg-surface px-6 py-10 text-center">
                <p className="text-sm font-semibold text-on-surface">
                  No job openings match your filter.
                </p>
                <p className="mt-1 text-xs text-on-surface-muted">
                  Try clearing the search query or switching to the All tab.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredJobs.map((job) => (
                  <article
                    key={job.id}
                    className="rounded-[22px] border border-border-subtle/80 bg-surface p-5 flex flex-col justify-between gap-5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] hover:border-royal-blue/35 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            job.status === "Open"
                              ? "bg-success-bg text-on-success-bg"
                              : "bg-surface-alt border border-border-subtle text-on-surface-muted"
                          }`}
                        >
                          {job.status}
                        </span>
                        <span className="inline-flex rounded-full bg-sky-accent px-2.5 py-0.5 text-[11px] font-bold text-on-sky-accent tabular-nums">
                          Min. Score: {job.minScore}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-[17px] font-bold tracking-tight text-on-surface leading-snug">
                        {job.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {job.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex rounded-full bg-surface-alt border border-border-subtle/80 px-2.5 py-1 text-[11.5px] font-medium text-on-surface-muted"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <p className="text-[12.5px] leading-relaxed text-on-surface-muted">
                        {job.cvsUploaded} CVs Uploaded • {job.recommended}{" "}
                        Recommended • {job.extraStat}
                      </p>

                      <Link
                        href={`/jobs/${job.id}`}
                        className={`w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 px-4 text-[12.5px] font-bold transition-all ${
                          job.featured
                            ? "bg-midnight-navy text-white hover:bg-navy-surface-elevated"
                            : "bg-surface border border-midnight-navy/70 text-on-surface hover:bg-surface-alt"
                        }`}
                      >
                        <span>Open Screening Workspace →</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Bottom 2-Column Section */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            {/* Pending Human-in-the-Loop Approvals */}
            <article className="xl:col-span-8 rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-[17px] font-bold tracking-tight text-on-surface">
                  Pending Human-in-the-Loop Approvals
                </h2>
                <span className="inline-flex rounded-full bg-warning-bg px-2.5 py-0.5 text-[11px] font-bold text-on-warning-bg tabular-nums">
                  {pendingApprovals.length} Pending
                </span>
              </div>

              {filteredApprovals.length === 0 ? (
                <p className="mt-6 text-sm text-on-surface-muted">
                  No pending approvals match your search.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-border-subtle/80">
                  {filteredApprovals.map((item) => (
                    <li
                      key={item.id}
                      className="py-4 first:pt-2 last:pb-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[14.5px] font-bold text-on-surface">
                            {item.candidateName}
                          </span>
                          <span className="inline-flex rounded-full bg-success-bg px-2 py-0.5 text-[11px] font-bold text-on-success-bg tabular-nums">
                            {item.matchScore}%
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] text-on-surface-muted">
                          {item.jobTitle} • {item.proposedSlot}
                        </p>
                      </div>

                      <Link
                        href={`/jobs/${item.jobId}/review/${item.id}`}
                        className="inline-flex items-center justify-center rounded-full bg-primary-accent text-on-primary-accent px-4 py-2 text-[12px] font-bold hover:scale-[1.02] active:scale-[0.98] transition-transform shrink-0 w-fit"
                      >
                        Review &amp; Approve
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </article>

            {/* Recent AI Agent Logs */}
            <article className="xl:col-span-4 rounded-[22px] border border-border-subtle/80 bg-surface p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.02)] flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[17px] font-bold tracking-tight text-on-surface">
                  Recent AI Agent Logs
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-royal-blue-deep shrink-0">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal-blue opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-royal-blue" />
                  </span>
                  Live
                </span>
              </div>

              <div className="mt-4 space-y-2.5 flex-1">
                {RECENT_AGENT_LOGS.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-border-subtle/70 bg-surface-alt px-3.5 py-2.5 font-mono text-[11.5px] leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="text-royal-blue-deep font-semibold shrink-0 tabular-nums">
                      {log.time}
                    </span>
                    <span className="text-on-surface min-w-0 break-words">
                      {log.message}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </div>
      </main>

      {/* Lightweight Create New Job Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-navy/45 backdrop-blur-xs p-4"
          onClick={() => setCreateOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-job-title"
        >
          <div
            className="w-full max-w-md rounded-[24px] border border-border-subtle bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="create-job-title"
                  className="text-lg font-extrabold tracking-tight text-on-surface"
                >
                  Create New Job Opening
                </h2>
                <p className="mt-0.5 text-xs text-on-surface-muted">
                  Add a role to your demo workspace (stored in local state).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-on-surface-muted hover:text-on-surface cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="job-title"
                  className="block text-xs font-semibold text-on-surface mb-1.5"
                >
                  Job Title
                </label>
                <input
                  id="job-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Fullstack Developer"
                  className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="job-category"
                    className="block text-xs font-semibold text-on-surface mb-1.5"
                  >
                    Category
                  </label>
                  <select
                    id="job-category"
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as "Tech" | "Design")
                    }
                    className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                  >
                    <option value="Tech">Tech</option>
                    <option value="Design">Design</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="job-score"
                    className="block text-xs font-semibold text-on-surface mb-1.5"
                  >
                    Min. Score
                  </label>
                  <input
                    id="job-score"
                    type="number"
                    min={50}
                    max={100}
                    value={newMinScore}
                    onChange={(e) => setNewMinScore(e.target.value)}
                    className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="job-skills"
                  className="block text-xs font-semibold text-on-surface mb-1.5"
                >
                  Required Skills (comma separated)
                </label>
                <input
                  id="job-skills"
                  type="text"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  placeholder="TypeScript, Next.js, SQL"
                  className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface focus:border-royal-blue focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-on-surface hover:bg-surface-alt cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-primary-accent px-5 py-2 text-xs font-bold text-on-primary-accent hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  Add Job Opening
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
