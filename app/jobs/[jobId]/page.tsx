import React, { Suspense } from "react";
import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import JobWorkspaceView from "@/components/jobs/JobWorkspaceView";

export const metadata: Metadata = {
  title: "Job Openings — HireFlow AI",
  description:
    "Batch upload PDF CVs, monitor AI screening progress, and review ranked candidates.",
};

function JobWorkspaceFallback() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar activeMenu="jobs" />
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="max-w-[1160px] mx-auto space-y-5 animate-pulse">
          <div className="h-4 w-64 rounded-full bg-border-subtle/70" />
          <div className="h-28 rounded-[22px] bg-surface border border-border-subtle/80" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 h-80 rounded-[22px] bg-surface border border-border-subtle/80" />
            <div className="lg:col-span-5 h-80 rounded-[22px] bg-surface border border-border-subtle/80" />
          </div>
          <div className="h-64 rounded-[22px] bg-surface border border-border-subtle/80" />
        </div>
      </main>
    </div>
  );
}

export default function JobOpeningsPage() {
  return (
    <Suspense fallback={<JobWorkspaceFallback />}>
      <JobWorkspaceView />
    </Suspense>
  );
}
