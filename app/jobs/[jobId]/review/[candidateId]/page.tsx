import React, { Suspense } from "react";
import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import CandidateReviewView from "@/components/jobs/CandidateReviewView";

export const metadata: Metadata = {
  title: "Approval Gate — HireFlow AI",
  description:
    "Human-in-the-Loop candidate review, interview slot selection, and email invitation approval.",
};

function CandidateReviewFallback() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-alt text-on-surface">
      <Sidebar activeMenu="approval" />
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="max-w-[1160px] mx-auto space-y-5 animate-pulse">
          <div className="h-4 w-72 rounded-full bg-border-subtle/70" />
          <div className="h-20 rounded-[20px] bg-lime-tint border border-primary-accent/60" />
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-7 space-y-5">
              <div className="h-72 rounded-[22px] bg-surface border border-border-subtle/80" />
              <div className="h-64 rounded-[22px] bg-surface border border-border-subtle/80" />
            </div>
            <div className="xl:col-span-5 h-[540px] rounded-[24px] bg-surface border-2 border-midnight-navy/20" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function ApprovalGatePage() {
  return (
    <Suspense fallback={<CandidateReviewFallback />}>
      <CandidateReviewView />
    </Suspense>
  );
}
