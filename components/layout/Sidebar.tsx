"use client";

import React, { useState } from "react";
import Link from "next/link";

export type SidebarMenuKey =
  | "dashboard"
  | "jobs"
  | "candidates"
  | "approval"
  | "calendar";

interface SidebarProps {
  activeMenu: SidebarMenuKey;
  jobsCount?: number;
  pendingCount?: number;
  jobId?: string;
}

export default function Sidebar({
  activeMenu,
  jobsCount = 3,
  pendingCount = 2,
  jobId = "job-1",
}: SidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItemClass = (isActive: boolean) =>
    `flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-[13.5px] font-semibold transition-colors ${
      isActive
        ? "bg-sky-accent text-on-surface"
        : "text-on-surface-muted hover:bg-surface-alt hover:text-on-surface"
    }`;

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-surface border-b border-border-subtle px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-midnight-navy shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                fill="#DDF85A"
              />
              <circle cx="12" cy="12" r="2.2" fill="#0F172A" />
            </svg>
          </span>
          <span className="font-bold text-[16px] tracking-tight text-on-surface">
            HireFlow AI
          </span>
        </Link>
        <button
          type="button"
          aria-label="Toggle sidebar navigation"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-surface text-on-surface cursor-pointer"
        >
          {sidebarOpen ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-midnight-navy/30 backdrop-blur-[1px]"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Desktop & Mobile Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "flex fixed inset-y-0 left-0 z-40 shadow-xl" : "hidden"
        } lg:flex lg:sticky lg:top-0 lg:h-screen w-60 shrink-0 flex-col justify-between bg-surface border-r border-border-subtle/80 p-4`}
      >
        <div className="flex flex-col gap-6">
          {/* Brand */}
          <div className="flex flex-col gap-2.5 px-1.5 pt-1">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-midnight-navy shadow-xs shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                    fill="#DDF85A"
                  />
                  <circle cx="12" cy="12" r="2.2" fill="#0F172A" />
                </svg>
              </span>
              <span className="font-bold text-[17px] tracking-tight text-on-surface">
                HireFlow AI
              </span>
            </Link>
            <span className="inline-flex items-center w-fit px-3 py-1 rounded-full bg-sky-accent/70 text-on-sky-accent text-[11px] font-semibold">
              Demo Workspace
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1" aria-label="Workspace navigation">
            <Link
              href="/dashboard"
              onClick={() => setSidebarOpen(false)}
              className={navItemClass(activeMenu === "dashboard")}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span className="truncate">Dashboard</span>
              </span>
            </Link>

            <Link
              href={`/jobs/${jobId}`}
              onClick={() => setSidebarOpen(false)}
              className={navItemClass(activeMenu === "jobs")}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  <path d="M3 12h18" />
                </svg>
                <span className="truncate">Job Openings</span>
              </span>
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-surface-alt border border-border-subtle text-on-surface text-[11px] font-bold tabular-nums shrink-0">
                {jobsCount}
              </span>
            </Link>

            <Link
              href="/candidates"
              onClick={() => setSidebarOpen(false)}
              className={navItemClass(activeMenu === "candidates")}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className="truncate">Candidates</span>
              </span>
            </Link>

            <Link
              href={`/jobs/${jobId}/review/cand-1`}
              onClick={() => setSidebarOpen(false)}
              className={navItemClass(activeMenu === "approval")}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="leading-tight">
                  Approval
                  <br />
                  Gate
                </span>
              </span>
            </Link>

            <Link
              href="/calendar"
              onClick={() => setSidebarOpen(false)}
              className={navItemClass(activeMenu === "calendar")}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2.5" />
                  <path d="M16 3v4M8 3v4M3 10h18" />
                </svg>
                <span className="leading-tight">
                  Calendar
                  <br />
                  Sync
                </span>
              </span>
            </Link>
          </nav>
        </div>

        {/* Workspace Profile Footer */}
        <div className="mt-6 bg-surface-alt border border-border-subtle/80 rounded-2xl p-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[12.5px] font-bold text-on-surface truncate">
              PT Inovasi Digital
            </p>
            <p className="text-[11.5px] text-on-surface-muted truncate">
              Demo HR
            </p>
          </div>
          <Link
            href="/"
            title="Log Out"
            aria-label="Log Out"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface hover:bg-surface-alt transition-colors shrink-0"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
          </Link>
        </div>
      </aside>
    </>
  );
}
