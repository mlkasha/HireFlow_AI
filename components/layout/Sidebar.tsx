"use client";

import React, { useState } from "react";
import Link from "next/link";

interface SidebarProps {
  activeMenu: "dashboard" | "jobs" | "approval";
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
    `flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
      isActive
        ? "bg-sky-accent text-on-surface"
        : "text-on-surface-muted hover:bg-surface-alt hover:text-on-surface"
    }`;

return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden sticky top-0 z-40 bg-surface border-b border-border-subtle px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-midnight-navy">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                fill="#DDF85A"
              />
              <circle cx="12" cy="12" r="2.5" fill="#0F172A" />
            </svg>
          </span>
          <span className="font-bold text-lg text-on-surface">HireFlow AI</span>
        </div>
        <button
          type="button"
          aria-label="Toggle sidebar navigation"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-subtle bg-surface text-on-surface"
        >
          ☰
        </button>
      </div>

      {/* Desktop & Mobile Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "flex" : "hidden"
        } lg:flex lg:w-60 lg:shrink-0 flex-col justify-between bg-surface border-r border-border-subtle p-4 lg:min-h-screen`}
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2.5 px-2 pt-1">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-midnight-navy shadow-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                    fill="#DDF85A"
                  />
                  <circle cx="12" cy="12" r="2.5" fill="#0F172A" />
                </svg>
              </span>
              <span className="font-bold text-lg text-on-surface">
                HireFlow AI
              </span>
            </Link>
            <span className="inline-flex items-center w-fit px-2.5 py-0.5 rounded-full bg-sky-accent text-on-sky-accent text-xs font-semibold">
              Demo Workspace
            </span>
          </div>

          <nav className="flex flex-col gap-1.5">
            <Link href="/dashboard" className={navItemClass(activeMenu === "dashboard")}>
              <span>Dashboard</span>
            </Link>
            <Link href={`/jobs/${jobId}`} className={navItemClass(activeMenu === "jobs")}>
              <span>Job Openings</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-alt border border-border-subtle text-on-surface text-xs tabular-nums">
                {jobsCount}
              </span>
            </Link>
            <Link
              href={`/jobs/${jobId}/review/cand-1`}
              className={navItemClass(activeMenu === "approval")}
            >
              <span className="truncate">Approval Gate</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-bg text-on-warning-bg text-xs tabular-nums shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-on-warning-bg" />
                <span>{pendingCount} Pending</span>
              </span>
            </Link>
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-on-surface-muted text-sm font-semibold">
              <span className="truncate">Calendar Sync</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-bg text-on-success-bg text-xs shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-on-success-bg" />
                <span>Connected</span>
              </span>
            </div>
          </nav>
        </div>

        <div className="mt-6 bg-surface-alt border border-border-subtle rounded-2xl p-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-on-surface truncate">
              PT Inovasi Digital
            </p>
            <p className="text-xs text-on-surface-muted truncate">Demo HR</p>
          </div>
          <Link
            href="/"
            title="Log Out"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-border-subtle text-on-surface-muted hover:text-on-surface shrink-0 text-xs"
          >
            ↪
          </Link>
        </div>
      </aside>
    </>
  );
}