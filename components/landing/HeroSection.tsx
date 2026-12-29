"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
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
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full bg-surface/90 border border-border-subtle/80 px-3.5 py-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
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
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[2.45rem] sm:text-[3.1rem] lg:text-[3.25rem] xl:text-[3.55rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-on-surface"
            >
              Smarter
              <br />
              Screening. Faster
              <br />
              Hiring Decisions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
              className="mt-5 max-w-[445px] text-[15px] sm:text-[15.5px] leading-[1.6] text-on-surface-muted"
            >
              Let our autonomous AI agent read CVs, match job criteria, uncover
              skill gaps, and draft interview schedules—while you stay in full
              control with one-click Human-in-the-Loop approval.
            </motion.p>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenModal("demo")}
              className="mt-7 inline-flex items-center gap-3.5 rounded-full bg-primary-accent text-on-primary-accent pl-7 pr-2 py-2 text-[14px] font-bold shadow-[0_10px_24px_-10px_rgba(15,23,42,0.22)] cursor-pointer"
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
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
              className="mt-7 flex flex-col items-start gap-2.5"
            >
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
            </motion.div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-6 relative mx-auto w-full max-w-[530px] lg:ml-auto lg:mr-0 pt-3 pb-4">
            {/* Top-right floating speed pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.35 },
                scale: { duration: 0.5, delay: 0.35 },
                y: {
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                },
              }}
              className="absolute -top-0.5 right-0 sm:right-2 lg:-right-2 z-20 inline-flex items-center gap-2.5 rounded-full bg-surface/95 backdrop-blur-sm border border-border-subtle/80 pl-4 pr-1.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.18)]"
            >
              <span className="text-[12px] font-semibold text-on-surface whitespace-nowrap">
                AI Screening Speed
              </span>
              <span className="rounded-full bg-primary-accent px-2.5 py-1 text-[11px] font-bold text-on-primary-accent whitespace-nowrap">
                +80% Faster
              </span>
            </motion.div>

            {/* Hero photograph */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.2, ease: "easeOut" },
                scale: { duration: 0.65, delay: 0.2, ease: "easeOut" },
                y: {
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.9,
                },
              }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[4/3.15] w-full overflow-hidden rounded-[24px] bg-slate-100 shadow-[0_22px_50px_-24px_rgba(15,23,42,0.3)] ring-1 ring-white/80"
            >
              <Image
                src="/images/hero-recruiter.jpg"
                alt="HR specialist reviewing AI-screened candidates on her laptop in a bright modern office"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 530px"
                className="object-cover object-center"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}