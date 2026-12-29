"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { ModalMode } from "@/components/landing/Navbar";

interface MetricsAndFooterProps {
  onOpenModal: (mode: ModalMode) => void;
}

const METRICS = [
  {
    value: "< 15 sec",
    label: "Average screening time per CV",
    cardClass:
      "bg-[#EEFCCB] border border-primary-accent/70 text-on-surface",
    labelClass: "text-on-surface/80",
  },
  {
    value: "80%",
    label: "Reduction in manual HR screening hours",
    cardClass: "bg-surface border border-border-subtle/80 text-on-surface",
    labelClass: "text-on-surface-muted",
  },
  {
    value: "100%",
    label: "Human-approved external actions & invites",
    cardClass: "bg-[#154BE3] border border-[#154BE3] text-white",
    labelClass: "text-white/90",
  },
  {
    value: "Zero",
    label: "Back-and-forth emails to schedule interviews",
    cardClass: "bg-surface border border-border-subtle/80 text-on-surface",
    labelClass: "text-on-surface-muted",
  },
];

const TECH_STACK = ["Next.js", "Gemini AI", "Supabase", "Google Calendar"];

export default function MetricsAndFooter({
  onOpenModal,
}: MetricsAndFooterProps) {
  return (
    <>
      {/* Metrics & Final CTA Banner */}
      <section
        id="for-smes"
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pb-24 scroll-mt-24"
      >
        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {METRICS.map((metric, index) => (
            <motion.article
              key={metric.value}
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{
                opacity: { duration: 0.45, delay: index * 0.12, ease: "easeOut" },
                x: { duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] },
                y: { type: "spring", stiffness: 320, damping: 22 },
                scale: { type: "spring", stiffness: 320, damping: 22 },
              }}
              className={`rounded-[24px] p-7 flex flex-col justify-between min-h-[158px] shadow-[0_1px_2px_rgba(15,23,42,0.03)] cursor-pointer ${metric.cardClass}`}
            >
              <div className="text-[2.1rem] sm:text-[2.3rem] font-extrabold leading-none tracking-[-0.03em]">
                {metric.value}
              </div>
              <p
                className={`mt-5 max-w-[190px] text-[13.5px] leading-[1.45] ${metric.labelClass}`}
              >
                {metric.label}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Gradient CTA Banner */}
        <div className="mt-14 rounded-[28px] border border-border-subtle/75 bg-[linear-gradient(96deg,#F8FFDE_0%,#F6FDEE_32%,#EFF7FF_68%,#E1F2FE_100%)] px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-[1.16] tracking-[-0.03em] text-on-surface">
              Ready to hire smarter with your AI recruitment partner?
            </h2>
            <p className="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-on-surface-muted">
              Experience autonomous CV screening with full Human-in-the-Loop
              control.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal("login")}
              className="inline-flex items-center justify-center rounded-full bg-primary-accent text-on-primary-accent px-6 py-3 text-[13px] font-bold shadow-[0_8px_20px_-10px_rgba(15,23,42,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
            >
              Sign In to Dashboard
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("demo")}
              className="inline-flex items-center justify-center rounded-full border border-border-subtle bg-surface text-on-surface px-6 py-3 text-[13px] font-bold hover:bg-surface-alt transition-colors cursor-pointer"
            >
              Launch Live Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle/80 bg-surface">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand column */}
            <div className="lg:col-span-5">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-midnight-navy">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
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
              <p className="mt-3.5 max-w-[240px] text-[13.5px] leading-[1.55] text-on-surface-muted">
                Agentic HR Collaboration for the Digital Economy.
              </p>
            </div>

            {/* Product */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-bold text-on-surface">Product</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] text-on-surface-muted">
                <li>
                  <a
                    href="#features"
                    className="hover:text-on-surface transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-on-surface transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("demo")}
                    className="hover:text-on-surface transition-colors cursor-pointer"
                  >
                    Live Demo
                  </button>
                </li>
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-bold text-on-surface">
                Tech Stack
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] text-on-surface-muted">
                {TECH_STACK.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Account */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-bold text-on-surface">Account</h3>
              <ul className="mt-3.5 space-y-2.5 text-[13px] text-on-surface-muted">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("login")}
                    className="hover:text-on-surface transition-colors cursor-pointer"
                  >
                    Log In
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal("demo")}
                    className="hover:text-on-surface transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-border-subtle/70 pt-6">
            <p className="text-[12.5px] text-on-surface-muted">
              © 2026 HireFlow AI. Built for Tech League 2026.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
