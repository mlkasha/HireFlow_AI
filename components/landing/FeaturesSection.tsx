import React, { useState, useRef, useEffect } from "react";
import type { ModalMode } from "@/components/landing/Navbar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

interface FeaturesSectionProps {
  onOpenModal?: (mode: ModalMode) => void;
}

const INTERVIEW_PROMPTS = [
  "1. How have you structured Jest or Playwright tests for Next.js App Router flows?",
  "2. Walk us through migrating a legacy React state store to TypeScript strict mode.",
  "3. Describe a production performance bottleneck you resolved in a B2B SaaS app.",
];

const AGENT_LOGS = [
  {
    line: "01",
    fn: "get_job_criteria(",
    arg: '"sr-frontend"',
    rest: ") → 200 OK",
  },
  {
    line: "02",
    fn: "save_candidate_evaluation(",
    arg: "score=88",
    rest: ") → saved",
  },
  {
    line: "03",
    fn: "check_calendar_slots(",
    arg: '"hr-lead"',
    rest: ") → 3 slots",
  },
];

export default function FeaturesSection({ onOpenModal }: FeaturesSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#how-it-works",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 4-Card Feature Bento Row */}
      <section
        id="features"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 scroll-mt-24"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Batch CV Screening */}
          <motion.article
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="step-card group relative overflow-hidden rounded-3xl border border-border-subtle bg-surface p-6 transition-colors duration-300 hover:border-midnight-navy hover:bg-midnight-navy hover:shadow-xl cursor-pointer"
        >
          {/* Contoh Ikon / Nomor Langkah: ikut berubah warna & membesar saat kartu di-hover */}
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-alt text-midnight-navy transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
            {/* Ikon / nomor langkah kamu di sini */}
          </div>

          {/* Judul Kartu: berubah jadi putih saat kartu di-hover */}
          <h3 className="text-lg font-bold text-on-surface transition-colors duration-300 group-hover:text-white">
            Judul Fitur
          </h3>

          {/* Deskripsi Kartu: berubah jadi putih transparan saat kartu di-hover */}
          <p className="mt-2 text-sm leading-relaxed text-on-surface-muted transition-colors duration-300 group-hover:text-white/80">
            Deskripsi singkat fitur kamu di sini.
          </p>
        </motion.article>

          {/* Card 2: Explainable Scoring */}
          <article className="group flex flex-col justify-between rounded-[24px] border border-border-subtle/80 bg-surface p-6 lg:p-7 min-h-[214px] transition-all hover:border-royal-blue/35 hover:shadow-[0_14px_32px_-20px_rgba(15,23,42,0.18)]">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep">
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
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <path d="M8 16v-4" />
                <path d="M12 16V8" />
                <path d="M16 16v-6" />
              </svg>
            </div>
            <div className="mt-8">
              <h2 className="text-[17px] font-bold tracking-tight text-on-surface">
                Explainable Scoring
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-on-surface-muted">
                Transparent match scores with clear skill-gap breakdown, no
                black box.
              </p>
            </div>
          </article>

          {/* Card 3: Human-in-the-Loop (Dark Featured Card) */}
          <article
            id="human-in-the-loop"
            className="scroll-mt-24 flex flex-col justify-between rounded-[24px] bg-midnight-navy text-on-midnight-navy p-6 lg:p-7 min-h-[214px] shadow-[0_18px_40px_-22px_rgba(15,23,42,0.55)]"
          >
            <div className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary-accent shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-white/90">
                Human-in-the-Loop
              </span>
            </div>
            <p className="mt-8 text-[20px] lg:text-[21px] font-semibold leading-[1.28] tracking-[-0.02em] text-white">
              Where autonomous AI meets human judgment.
            </p>
          </article>

          {/* Card 4: 1-Click Calendar Sync */}
          <article className="group flex flex-col justify-between rounded-[24px] border border-border-subtle/80 bg-surface p-6 lg:p-7 min-h-[214px] transition-all hover:border-royal-blue/35 hover:shadow-[0_14px_32px_-20px_rgba(15,23,42,0.18)]">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep">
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
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4" />
                <path d="M8 3v4" />
                <path d="M3 10h18" />
                <path d="M8 14h.01" />
                <path d="M12 14h.01" />
                <path d="M16 14h.01" />
                <path d="M8 18h.01" />
                <path d="M12 18h.01" />
              </svg>
            </div>
            <div className="mt-8">
              <h2 className="text-[17px] font-bold tracking-tight text-on-surface">
                1-Click Calendar Sync
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-on-surface-muted">
                Auto-check HR availability and send Google Meet invites after
                approval.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-24"
      >
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-royal-blue-deep">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.03em] text-on-surface">
            Autonomous Execution.
            <br />
            Human Control.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Step 01 */}
          <article className="rounded-[24px] border border-border-subtle/80 bg-surface p-6 flex flex-col min-h-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold text-royal-blue-deep">
                Step 01
              </span>
              <svg
                width="19"
                height="19"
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
                <path d="M8 13h8" />
                <path d="M8 17h5" />
              </svg>
            </div>
            <h3 className="mt-6 text-[17.5px] font-bold leading-snug tracking-tight text-on-surface">
              Upload &amp; Criteria
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.58] text-on-surface-muted">
              HR selects a job role and uploads candidate PDFs (or loads instant
              dummy CVs).
            </p>
          </article>

          {/* Step 02 */}
          <article className="rounded-[24px] border border-sky-200/90 bg-[#F0F8FF] p-6 flex flex-col min-h-[250px]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-surface px-3 py-1 text-[11px] font-bold text-royal-blue-deep shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                Step 02
              </span>
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-royal-blue-deep shrink-0"
                aria-hidden="true"
              >
                <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                <path d="M12 5v13" />
              </svg>
            </div>
            <h3 className="mt-6 text-[17.5px] font-bold leading-snug tracking-tight text-on-surface">
              Autonomous Agent Analysis
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.58] text-on-surface-muted">
              AI agent queries job requirements, scores every CV, highlights
              skill gaps, and generates tailored interview questions.
            </p>
          </article>

          {/* Step 03 */}
          <article className="rounded-[24px] border-2 border-primary-accent bg-[#F9FFE0] p-6 flex flex-col min-h-[250px] shadow-[0_12px_30px_-20px_rgba(15,23,42,0.18)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-primary-accent px-3 py-1 text-[11px] font-bold text-on-primary-accent">
                Step 03
              </span>
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-on-surface shrink-0"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h3 className="mt-6 text-[17.5px] font-bold leading-snug tracking-tight text-on-surface">
              Human-in-the-Loop Gate
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.58] text-on-surface-muted">
              The agent pauses. HR reviews top candidates, edits interview slots
              or email drafts, and clicks{" "}
              <strong className="font-bold text-on-surface">Approve</strong>.
            </p>
          </article>

          {/* Step 04 */}
          <article className="rounded-[24px] border border-border-subtle/80 bg-surface p-6 flex flex-col min-h-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold text-royal-blue-deep">
                Step 04
              </span>
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-royal-blue-deep shrink-0"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4" />
                <path d="M8 3v4" />
                <path d="M3 10h18" />
                <path d="m9.5 15.5 1.8 1.8 3.5-3.6" />
              </svg>
            </div>
            <h3 className="mt-6 text-[17.5px] font-bold leading-snug tracking-tight text-on-surface">
              Instant Execution
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.58] text-on-surface-muted">
              Upon approval, the agent automatically books Google Calendar +
              Meet links and sends candidate email invitations.
            </p>
          </article>
        </div>
      </section>

      {/* Core Capabilities (2x2 Grid) */}
      <section
        id="core-capabilities"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-24"
      >
        <div className="max-w-xl">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-royal-blue-deep">
            Core Capabilities
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em] text-on-surface">
            End-to-end recruitment,
            <br />
            without the complexity.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Explainable AI & Skill Gap */}
          <div className="rounded-[28px] border border-border-subtle/75 bg-surface-alt/55 p-2.5">
            <article className="h-full rounded-[22px] border border-border-subtle/70 bg-surface p-6 sm:p-7 flex flex-col justify-between gap-8">
              <div>
                <h3 className="text-[20px] font-bold tracking-tight text-on-surface">
                  Explainable AI &amp; Skill Gap
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-on-surface-muted">
                  See exactly why a candidate matches your role and which skills
                  need probing before the first call.
                </p>
              </div>

              <div className="rounded-2xl border border-border-subtle/80 bg-surface-alt/40 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-midnight-navy text-[12px] font-bold text-white shrink-0">
                      AR
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-on-surface leading-tight">
                        Aulia Rahman
                      </p>
                      <p className="text-[12px] text-on-surface-muted leading-tight mt-0.5">
                        Senior Frontend Engineer
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-accent px-3 py-1 text-[11.5px] font-bold text-on-surface whitespace-nowrap">
                    Match Score: 88%
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1 text-[11.5px] font-semibold text-on-success-bg">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    TypeScript
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1 text-[11.5px] font-semibold text-on-success-bg">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    Next.js
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-3 py-1 text-[11.5px] font-semibold text-on-warning-bg">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z" />
                      <path d="M12 9v4" />
                      <path d="M12 17h.01" />
                    </svg>
                    Unit Testing
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* Card 2: Auto-Generated Interview Guide */}
          <div className="rounded-[28px] border border-border-subtle/75 bg-surface-alt/55 p-2.5">
            <article className="h-full rounded-[22px] border border-border-subtle/70 bg-surface p-6 sm:p-7 flex flex-col">
              <h3 className="text-[20px] font-bold tracking-tight text-on-surface">
                Auto-Generated Interview Guide
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] text-on-surface-muted">
                Tailored technical and behavioral questions generated directly
                from each candidate&apos;s CV gaps.
              </p>

              <div className="mt-6 flex-1 rounded-2xl border border-border-subtle/80 bg-surface-alt/60 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-royal-blue-deep">
                    AI Interview Prompts
                  </span>
                  <span className="text-[11.5px] font-medium text-on-surface-muted">
                    3 Questions
                  </span>
                </div>

                <ol className="mt-3.5 space-y-2.5">
                  {INTERVIEW_PROMPTS.map((prompt) => (
                    <li
                      key={prompt}
                      className="rounded-xl border border-border-subtle/70 bg-surface px-4 py-3 text-[13px] leading-[1.5] text-on-surface"
                    >
                      {prompt}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </div>

          {/* Card 3: Live Agent Activity Log */}
          <div className="rounded-[28px] border border-border-subtle/75 bg-surface-alt/55 p-2.5">
            <article className="h-full rounded-[22px] border border-border-subtle/70 bg-surface p-6 sm:p-7 flex flex-col justify-between gap-7">
              <div>
                <h3 className="text-[20px] font-bold tracking-tight text-on-surface">
                  Live Agent Activity Log
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-on-surface-muted">
                  Full observability into every autonomous tool call—watch the
                  agent evaluate criteria in real time.
                </p>
              </div>

              <div className="rounded-2xl bg-midnight-navy p-4 sm:p-5 text-white shadow-inner">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="inline-flex items-center gap-2 text-[12px] font-mono text-white/80">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <path d="m7 9 3 3-3 3" />
                      <path d="M13 15h4" />
                    </svg>
                    <span>agent-trace.log</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-primary-accent">
                    <span className="h-2 w-2 rounded-full bg-primary-accent" />
                    <span>Active</span>
                  </div>
                </div>

                <div className="mt-3.5 space-y-2 font-mono text-[11.5px] sm:text-[12.5px] leading-relaxed overflow-x-auto">
                  {AGENT_LOGS.map((entry) => (
                    <div key={entry.line} className="whitespace-nowrap">
                      <span className="text-white/40 mr-2.5">{entry.line}</span>
                      <span className="text-white/90">{entry.fn}</span>
                      <span className="text-primary-accent">{entry.arg}</span>
                      <span className="text-white/90">{entry.rest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Card 4: Safe Approval Gate */}
          <div className="rounded-[28px] border border-border-subtle/75 bg-surface-alt/55 p-2.5">
            <article className="h-full rounded-[22px] border border-border-subtle/70 bg-surface p-6 sm:p-7 flex flex-col justify-between gap-7">
              <div>
                <h3 className="text-[20px] font-bold tracking-tight text-on-surface">
                  Safe Approval Gate
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-on-surface-muted">
                  Zero unapproved emails or calendar invites. Review the exact
                  slot and message before anything goes out.
                </p>
              </div>

              <div className="rounded-2xl border border-border-subtle/80 bg-surface-alt/40 p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-xl border border-border-subtle/80 bg-surface px-3.5 py-3">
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
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-[11px] text-on-surface-muted leading-tight">
                        Google Calendar
                      </p>
                      <p className="text-[12.5px] font-bold text-on-surface leading-tight mt-0.5">
                        Thu, 10:00 AM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-border-subtle/80 bg-surface px-3.5 py-3">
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
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-[11px] text-on-surface-muted leading-tight">
                        Email Draft
                      </p>
                      <p className="text-[12.5px] font-bold text-on-surface leading-tight mt-0.5 truncate">
                        Interview Invite Ready
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal?.("demo")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary-accent text-on-primary-accent py-2.5 px-4 text-[13px] font-bold hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer"
                >
                  <svg
                    width="15"
                    height="15"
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
                  <span>Approve &amp; Schedule Interview</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
