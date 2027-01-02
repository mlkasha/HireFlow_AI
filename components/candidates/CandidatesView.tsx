"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import {
  ALL_CANDIDATES,
  INITIAL_JOBS,
  type CandidateDirectoryStatus,
} from "@/lib/dashboard-data";

type StatusFilter = "all" | "recommended" | "pending" | "scheduled";

const PAGE_SIZE = 5;

function renderStatus(status: CandidateDirectoryStatus) {
  switch (status) {
    case "Pending Approval":
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-on-warning-bg leading-tight">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0" />
          <span>
            Pending
            <br />
            Approval
          </span>
        </span>
      );
    case "Interview Scheduled":
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-on-success-bg leading-tight">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-700 shrink-0" />
          <span>
            Interview
            <br />
            Scheduled
          </span>
        </span>
      );
    case "Needs Review":
      return (
        <span className="inline-flex text-[12px] font-semibold text-royal-blue-deep whitespace-nowrap">
          Needs Review
        </span>
      );
    case "Reviewed":
      return (
        <span className="inline-flex rounded-full bg-surface-alt border border-border-subtle px-3 py-1 text-[11.5px] font-semibold text-on-surface-muted whitespace-nowrap">
          Reviewed
        </span>
      );
  }
}

export default function CandidatesView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const roles = useMemo(() => {
    return Array.from(new Set(ALL_CANDIDATES.map((c) => c.appliedRole)));
  }, []);

  const filteredCandidates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_CANDIDATES.filter((candidate) => {
      const matchesRole =
        selectedRole === "all" || candidate.appliedRole === selectedRole;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "recommended" && candidate.recommended) ||
        (statusFilter === "pending" &&
          candidate.status === "Pending Approval") ||
        (statusFilter === "scheduled" &&
          candidate.status === "Interview Scheduled");

      const matchesSearch =
        query.length === 0 ||
        candidate.name.toLowerCase().includes(query) ||
        candidate.email.toLowerCase().includes(query) ||
        candidate.appliedRole.toLowerCase().includes(query) ||
        candidate.matchedSkills.some((s) => s.toLowerCase().includes(query)) ||
        candidate.skillGaps.some((g) => g.toLowerCase().includes(query));

      return matchesRole && matchesStatus && matchesSearch;
    });
  }, [searchQuery, selectedRole, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCandidates.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedCandidates = filteredCandidates.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const showingFrom = filteredCandidates.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(
    startIndex + PAGE_SIZE,
    filteredCandidates.length
  );

  const handleFilterChange = (next: StatusFilter) => {
    setStatusFilter(next);
    setCurrentPage(1);
  };

  const handleRoleChange = (next: string) => {
    setSelectedRole(next);
    setCurrentPage(1);
  };

  const handleSearchChange = (next: string) => {
    setSearchQuery(next);
    setCurrentPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar
        activeMenu="candidates"
        jobsCount={INITIAL_JOBS.length}
        pendingCount={2}
      />

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="max-w-[1160px] mx-auto space-y-5">
          {/* Header Row */}
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-[26px] sm:text-[28px] font-extrabold tracking-[-0.025em] text-on-surface leading-tight">
                Candidates
              </h1>
              <p className="mt-1 text-[13.5px] text-on-surface-muted">
                All AI-screened applicants across your active job openings.
              </p>
            </div>

            <Link
              href="/jobs/job-1"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary-accent text-on-primary-accent px-5 py-2.5 text-[13px] font-bold hover:scale-[1.02] active:scale-[0.98] transition-transform shrink-0 w-fit"
            >
              <span className="text-[15px] leading-none">+</span>
              <span>Upload Batch CV</span>
            </Link>
          </header>

          {/* Filter & Search Bar */}
          <section
            aria-label="Filter candidates"
            className="rounded-[20px] border border-border-subtle/80 bg-surface p-3 flex flex-col xl:flex-row xl:items-center gap-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 min-w-0">
              {/* Search */}
              <div className="relative flex-1 min-w-0">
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
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by candidate name, role, or skill..."
                  aria-label="Search by candidate name, role, or skill"
                  className="w-full rounded-full border border-border-subtle bg-surface-alt/50 pl-9 pr-4 py-2 text-[12.5px] text-on-surface placeholder:text-on-surface-muted/75 focus:border-royal-blue focus:outline-none"
                />
              </div>

              {/* Role Dropdown */}
              <div className="relative sm:w-[190px] shrink-0">
                <select
                  value={selectedRole}
                  onChange={(e) => handleRoleChange(e.target.value)}
                  aria-label="Filter by applied role"
                  className="w-full appearance-none rounded-full border border-border-subtle bg-surface pl-4 pr-9 py-2 text-[12.5px] font-semibold text-on-surface focus:border-royal-blue focus:outline-none cursor-pointer"
                >
                  <option value="all">All Roles</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-muted"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            {/* Status Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-1.5 shrink-0"
              role="tablist"
              aria-label="Candidate status filter"
            >
              <button
                type="button"
                role="tab"
                aria-selected={statusFilter === "all"}
                onClick={() => handleFilterChange("all")}
                className={`rounded-full px-3.5 py-2 text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === "all"
                    ? "bg-midnight-navy text-white"
                    : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                }`}
              >
                All ({ALL_CANDIDATES.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={statusFilter === "recommended"}
                onClick={() => handleFilterChange("recommended")}
                className={`rounded-full px-3.5 py-2 text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === "recommended"
                    ? "bg-midnight-navy text-white"
                    : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                }`}
              >
                Recommended
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={statusFilter === "pending"}
                onClick={() => handleFilterChange("pending")}
                className={`rounded-full px-3.5 py-2 text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === "pending"
                    ? "bg-midnight-navy text-white"
                    : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                }`}
              >
                Pending Approval
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={statusFilter === "scheduled"}
                onClick={() => handleFilterChange("scheduled")}
                className={`rounded-full px-3.5 py-2 text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === "scheduled"
                    ? "bg-midnight-navy text-white"
                    : "bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface"
                }`}
              >
                Scheduled
              </button>
            </div>
          </section>

          {/* Candidates Table Card */}
          <section className="rounded-[22px] border border-border-subtle/80 bg-surface overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.02)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface-alt/40 text-[11px] font-bold uppercase tracking-[0.06em] text-on-surface-muted">
                    <th className="py-3.5 pl-6 pr-4">Candidate</th>
                    <th className="py-3.5 px-4">Applied Role</th>
                    <th className="py-3.5 px-4 text-center">
                      AI Match
                      <br />
                      Score
                    </th>
                    <th className="py-3.5 px-4">Matched Skills &amp; Gaps</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 pl-4 pr-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle/75">
                  {paginatedCandidates.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-12 px-6 text-center text-sm text-on-surface-muted"
                      >
                        No candidates match your current search or filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedCandidates.map((candidate) => (
                      <tr
                        key={candidate.id}
                        className="hover:bg-surface-alt/40 transition-colors"
                      >
                        <td className="py-4 pl-6 pr-4 align-middle">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-midnight-navy text-[12px] font-bold text-white shrink-0">
                              {candidate.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[13.5px] font-bold text-on-surface leading-snug">
                                {candidate.name}
                              </p>
                              <p className="text-[12px] text-on-surface-muted leading-snug">
                                {candidate.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-4 align-middle text-[13px] font-medium text-on-surface max-w-[170px] leading-snug">
                          {candidate.appliedRole}
                        </td>

                        <td className="py-4 px-4 align-middle text-center">
                          {candidate.matchScore >= 80 ? (
                            <span className="text-[13.5px] font-extrabold text-on-success-bg tabular-nums">
                              {candidate.matchScore}%
                            </span>
                          ) : candidate.matchScore >= 70 ? (
                            <span className="text-[13.5px] font-extrabold text-royal-blue-deep tabular-nums">
                              {candidate.matchScore}%
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full bg-surface-alt border border-border-subtle px-2.5 py-0.5 text-[12.5px] font-bold text-on-surface-muted tabular-nums">
                              {candidate.matchScore}%
                            </span>
                          )}
                        </td>

                        <td className="py-4 px-4 align-middle">
                          <div className="flex flex-wrap gap-x-3 gap-y-1 max-w-[240px] text-[12px] font-semibold">
                            {candidate.matchedSkills.map((skill) => (
                              <span key={skill} className="text-on-success-bg">
                                {skill}
                              </span>
                            ))}
                            {candidate.skillGaps.map((gap) => (
                              <span key={gap} className="text-on-warning-bg">
                                {gap}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="py-4 px-4 align-middle">
                          {renderStatus(candidate.status)}
                        </td>

                        <td className="py-4 pl-4 pr-6 align-middle text-right">
                          <Link
                            href={`/jobs/${candidate.jobId}/review/${candidate.reviewId}`}
                            className="inline-flex items-center justify-center rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-[12px] font-bold text-on-surface hover:bg-surface-alt transition-colors whitespace-nowrap"
                          >
                            Review →
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="border-t border-border-subtle/80 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-[12.5px] text-on-surface-muted">
                Showing {showingFrom}–{showingTo} of {filteredCandidates.length}{" "}
                candidates
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-[12px] font-semibold text-on-surface hover:bg-surface-alt disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span aria-hidden="true">‹</span>
                  <span>Previous</span>
                </button>

                {pageNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCurrentPage(num)}
                    aria-current={num === safePage ? "page" : undefined}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                      num === safePage
                        ? "bg-midnight-navy text-white"
                        : "border border-border-subtle bg-surface text-on-surface hover:bg-surface-alt"
                    }`}
                  >
                    {num}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface px-3 py-1.5 text-[12px] font-semibold text-on-surface hover:bg-surface-alt disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Next</span>
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
