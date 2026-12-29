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
            className="group flex flex-col justify-between rounded-[24px] border border-border-subtle/80 bg-surface p-6 lg:p-7 min-h-[214px] transition-colors duration-300 hover:border-midnight-navy hover:bg-midnight-navy hover:shadow-[0_18px_40px_-22px_rgba(15,23,42,0.55)] cursor-pointer"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
            </div>
            <div className="mt-8">
              <h2 className="text-[17px] font-bold tracking-tight text-on-surface transition-colors duration-300 group-hover:text-white">
                Batch CV Screening
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-on-surface-muted transition-colors duration-300 group-hover:text-white/80">
                Upload multiple PDF CVs and extract structured insights in
                seconds.
              </p>
            </div>
          </motion.article>

          {/* Card 2: Explainable Scoring */}
          <motion.article
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group flex flex-col justify-between rounded-[24px] border border-border-subtle/80 bg-surface p-6 lg:p-7 min-h-[214px] transition-colors duration-300 hover:border-midnight-navy hover:bg-midnight-navy hover:shadow-[0_18px_40px_-22px_rgba(15,23,42,0.55)] cursor-pointer"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
              <h2 className="text-[17px] font-bold tracking-tight text-on-surface transition-colors duration-300 group-hover:text-white">
                Explainable Scoring
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-on-surface-muted transition-colors duration-300 group-hover:text-white/80">
                Transparent match scores with clear skill-gap breakdown, no
                black box.
              </p>
            </div>
          </motion.article>

          {/* Card 3: Human-in-the-Loop */}
          <motion.article
            id="human-in-the-loop"
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group scroll-mt-24 flex flex-col justify-between rounded-[24px] border border-border-subtle/80 bg-surface p-6 lg:p-7 min-h-[214px] transition-colors duration-300 hover:border-midnight-navy hover:bg-midnight-navy hover:shadow-[0_18px_40px_-22px_rgba(15,23,42,0.55)] cursor-pointer"
          >
            <div className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-royal-blue-deep transition-colors duration-300 group-hover:bg-primary-accent shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-royal-blue-deep transition-colors duration-300 group-hover:text-white/90">
                Human-in-the-Loop
              </span>
            </div>
            <p className="mt-8 text-[20px] lg:text-[21px] font-semibold leading-[1.28] tracking-[-0.02em] text-on-surface transition-colors duration-300 group-hover:text-white">
              Where autonomous AI meets human judgment.
            </p>
          </motion.article>

          {/* Card 4: 1-Click Calendar Sync */}
          <motion.article
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group flex flex-col justify-between rounded-[24px] border border-border-subtle/80 bg-surface p-6 lg:p-7 min-h-[214px] transition-colors duration-300 hover:border-midnight-navy hover:bg-midnight-navy hover:shadow-[0_18px_40px_-22px_rgba(15,23,42,0.55)] cursor-pointer"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sky-accent text-royal-blue-deep transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
              <h2 className="text-[17px] font-bold tracking-tight text-on-surface transition-colors duration-300 group-hover:text-white">
                1-Click Calendar Sync
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-on-surface-muted transition-colors duration-300 group-hover:text-white/80">
                Auto-check HR availability and send Google Meet invites after
                approval.
              </p>
            </div>
          </motion.article>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-royal-blue-deep">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.03em] text-on-surface">
            Autonomous Execution.
            <br />
            Human Control.
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Step 01 */}
          <motion.article
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.05, ease: "easeOut" },
              y: { type: "spring", stiffness: 320, damping: 24 },
              scale: { type: "spring", stiffness: 320, damping: 22 },
            }}
            className="group rounded-[24px] border border-border-subtle/80 bg-surface p-6 flex flex-col min-h-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-300 hover:border-primary-accent hover:bg-[#F9FFE0] hover:shadow-[0_18px_36px_-20px_rgba(15,23,42,0.22)] cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold text-royal-blue-deep transition-colors duration-300 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
                className="text-royal-blue-deep transition-colors duration-300 group-hover:text-on-surface shrink-0"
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
          </motion.article>

          {/* Step 02 */}
          <motion.article
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.15, ease: "easeOut" },
              y: { type: "spring", stiffness: 320, damping: 24 },
              scale: { type: "spring", stiffness: 320, damping: 22 },
            }}
            className="group rounded-[24px] border border-border-subtle/80 bg-surface p-6 flex flex-col min-h-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-300 hover:border-primary-accent hover:bg-[#F9FFE0] hover:shadow-[0_18px_36px_-20px_rgba(15,23,42,0.22)] cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold text-royal-blue-deep transition-colors duration-300 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
                className="text-royal-blue-deep transition-colors duration-300 group-hover:text-on-surface shrink-0"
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
          </motion.article>

          {/* Step 03 */}
          <motion.article
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.25, ease: "easeOut" },
              y: { type: "spring", stiffness: 320, damping: 24 },
              scale: { type: "spring", stiffness: 320, damping: 22 },
            }}
            className="group rounded-[24px] border border-border-subtle/80 bg-surface p-6 flex flex-col min-h-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-300 hover:border-primary-accent hover:bg-[#F9FFE0] hover:shadow-[0_18px_36px_-20px_rgba(15,23,42,0.22)] cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold text-royal-blue-deep transition-colors duration-300 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
                className="text-royal-blue-deep transition-colors duration-300 group-hover:text-on-surface shrink-0"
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
          </motion.article>

          {/* Step 04 */}
          <motion.article
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{
              opacity: { duration: 0.5, delay: 0.35, ease: "easeOut" },
              y: { type: "spring", stiffness: 320, damping: 24 },
              scale: { type: "spring", stiffness: 320, damping: 22 },
            }}
            className="group rounded-[24px] border border-border-subtle/80 bg-surface p-6 flex flex-col min-h-[250px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-300 hover:border-primary-accent hover:bg-[#F9FFE0] hover:shadow-[0_18px_36px_-20px_rgba(15,23,42,0.22)] cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold text-royal-blue-deep transition-colors duration-300 group-hover:bg-primary-accent group-hover:text-on-primary-accent">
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
                className="text-royal-blue-deep transition-colors duration-300 group-hover:text-on-surface shrink-0"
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
          </motion.article>
        </div>
      </section>

      {/* Core Capabilities (2-Card Grid) */}
      <section
        id="core-capabilities"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-royal-blue-deep">
            Core Capabilities
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em] text-on-surface">
            End-to-end recruitment,
            <br />
            without the complexity.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Auto-Generated Interview Guide */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{
              opacity: { duration: 0.55, delay: 0.05, ease: "easeOut" },
              y: { type: "spring", stiffness: 300, damping: 24 },
              scale: { type: "spring", stiffness: 300, damping: 24 },
            }}
            className="rounded-[28px] border border-border-subtle/75 bg-surface-alt/55 p-2.5 transition-colors duration-300 hover:border-royal-blue/35 hover:shadow-[0_20px_44px_-24px_rgba(15,23,42,0.22)]"
          >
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
                  {INTERVIEW_PROMPTS.map((prompt, index) => (
                    <motion.li
                      key={prompt}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{ x: 4 }}
                      transition={{
                        opacity: { duration: 0.4, delay: 0.2 + index * 0.12 },
                        x: { type: "spring", stiffness: 350, damping: 24 },
                      }}
                      className="rounded-xl border border-border-subtle/70 bg-surface px-4 py-3 text-[13px] leading-[1.5] text-on-surface transition-colors duration-200 hover:border-royal-blue/40 hover:bg-[#F9FCFF]"
                    >
                      {prompt}
                    </motion.li>
                  ))}
                </ol>
              </div>
            </article>
          </motion.div>

          {/* Card 2: Live Agent Activity Log */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{
              opacity: { duration: 0.55, delay: 0.18, ease: "easeOut" },
              y: { type: "spring", stiffness: 300, damping: 24 },
              scale: { type: "spring", stiffness: 300, damping: 24 },
            }}
            className="rounded-[28px] border border-border-subtle/75 bg-surface-alt/55 p-2.5 transition-colors duration-300 hover:border-royal-blue/35 hover:shadow-[0_20px_44px_-24px_rgba(15,23,42,0.22)]"
          >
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
                    <motion.span
                      animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-2 w-2 rounded-full bg-primary-accent"
                    />
                    <span>Active</span>
                  </div>
                </div>

                <div className="mt-3.5 space-y-2 font-mono text-[11.5px] sm:text-[12.5px] leading-relaxed overflow-x-auto">
                  {AGENT_LOGS.map((entry, index) => (
                    <motion.div
                      key={entry.line}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.3 + index * 0.18,
                        ease: "easeOut",
                      }}
                      className="whitespace-nowrap"
                    >
                      <span className="text-white/40 mr-2.5">{entry.line}</span>
                      <span className="text-white/90">{entry.fn}</span>
                      <span className="text-primary-accent">{entry.arg}</span>
                      <span className="text-white/90">{entry.rest}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </section>
    </>
  );
}
