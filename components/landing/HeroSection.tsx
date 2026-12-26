"use client";

import React from "react";
import Image from "next/image";
import type { ModalMode } from "@/components/landing/Navbar";

interface HeroSectionProps {
  onOpenModal: (mode: ModalMode) => void;
}

const AVATARS = [
  { src: "/images/avatar-1.jpg", alt: "HR leader portrait 1" },
  { src: "/images/avatar-2.jpg", alt: "HR leader portrait 2" },
  { src: "/images/avatar-3.jpg", alt: "HR leader portrait 3" },
];

export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-7 pb-5 sm:pb-6">
      <div className="relative overflow-hidden rounded-[28px] border border-border-subtle/80 bg-[linear-gradient(128deg,#E4F1FE_0%,#EFF7FF_36%,#F9FCFF_68%,#FFFFFF_100%)] px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12 xl:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-sky-accent/70 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface/90 border border-border-subtle/80 px-3.5 py-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className="text-royal-blue shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M9.5 3L11.2 7.8L16 9.5L11.2 11.2L9.5 16L7.8 11.2L3 9.5L7.8 7.8L9.5 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.5 13L18.4 15.6L21 16.5L18.4 17.4L17.5 20L16.6 17.4L14 16.5L16.6 15.6L17.5 13Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[12px] font-semibold text-on-surface tracking-tight">
                Agentic AI for Modern HR Teams
              </span>
            </div>

            <h1 className="mt-6 text-[2.45rem] sm:text-[3.1rem] lg:text-[3.25rem] xl:text-[3.55rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-on-surface">
              Smarter
              <br />
              Screening. Faster
              <br />
              Hiring Decisions.
            </h1>

            <p className="mt-5 max-w-[445px] text-[15px] sm:text-[15.5px] leading-[1.6] text-on-surface-muted">
              Let our autonomous AI agent read CVs, match job criteria, uncover
              skill gaps, and draft interview schedules—while you stay in full
              control with one-click Human-in-the-Loop approval.
            </p>

            <button
              type="button"
              onClick={() => onOpenModal("demo")}
              className="mt-7 inline-flex items-center gap-3.5 rounded-full bg-primary-accent text-on-primary-accent pl-7 pr-2 py-2 text-[14px] font-bold shadow-[0_10px_24px_-10px_rgba(15,23,42,0.22)] hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span>Try HR Demo Free</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-midnight-navy text-on-midnight-navy">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </button>

            <div className="mt-7 flex flex-col items-start gap-2.5">
              <div className="flex items-center -space-x-2.5">
                {AVATARS.map((avatar) => (
                  <div
                    key={avatar.src}
                    className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-surface bg-slate-200"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      sizes="36px"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[12.5px] leading-snug text-on-surface-muted">
                Built for Startups, SMEs &amp; Agile HR Teams —{" "}
                <strong className="font-bold text-on-surface">
                  80% faster CV screening
                </strong>
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-6 relative mx-auto w-full max-w-[530px] lg:ml-auto lg:mr-0 pt-3 pb-4">
            {/* Top-right floating speed pill */}
            <div className="absolute -top-0.5 right-0 sm:right-2 lg:-right-2 z-20 inline-flex items-center gap-2.5 rounded-full bg-surface/95 backdrop-blur-sm border border-border-subtle/80 pl-4 pr-1.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.18)]">
              <span className="text-[12px] font-semibold text-on-surface whitespace-nowrap">
                AI Screening Speed
              </span>
              <span className="rounded-full bg-primary-accent px-2.5 py-1 text-[11px] font-bold text-on-primary-accent whitespace-nowrap">
                +80% Faster
              </span>
            </div>

            {/* Hero photograph */}
            <div className="relative aspect-[4/3.15] w-full overflow-hidden rounded-[24px] bg-slate-100 shadow-[0_22px_50px_-24px_rgba(15,23,42,0.3)] ring-1 ring-white/80">
              <Image
                src="/images/hero-recruiter.jpg"
                alt="HR specialist reviewing AI-screened candidates on her laptop in a bright modern office"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 530px"
                className="object-cover object-center"
              />
            </div>

            {/* Bottom-left floating live agent status card */}
            <div className="relative -mt-12 mx-2 sm:mx-0 sm:absolute sm:mt-0 sm:-bottom-1 sm:-left-8 lg:-left-12 z-20 w-auto sm:w-[300px] rounded-[20px] bg-surface/98 backdrop-blur-sm border border-border-subtle/80 p-4 shadow-[0_20px_44px_-14px_rgba(15,23,42,0.22)]">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal-blue opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-royal-blue" />
                </span>
                <span className="text-[12.5px] font-bold text-on-surface">
                  Live Agent Status
                </span>
              </div>

              <ul className="mt-3 space-y-2 text-[12.5px] font-medium text-on-surface">
                <li className="flex items-center gap-2">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-on-surface-muted shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
                  </svg>
                  <span>12 CVs Analyzed</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-on-surface-muted shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
                  </svg>
                  <span>3 Top Candidates Ranked (92% Match)</span>
                </li>
              </ul>

              <div className="mt-3 flex items-center gap-2 rounded-xl bg-warning-bg px-3 py-2 text-[12px] font-semibold text-on-warning-bg">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M6 2h12" />
                  <path d="M6 22h12" />
                  <path d="M8 2v4.5a4 4 0 0 0 1.4 3L12 12l2.6-2.5a4 4 0 0 0 1.4-3V2" />
                  <path d="M16 22v-4.5a4 4 0 0 0-1.4-3L12 12l-2.6 2.5a4 4 0 0 0-1.4 3V22" />
                </svg>
                <span>Waiting HR Approval to Schedule</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
