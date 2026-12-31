"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ModalMode } from "@/components/landing/Navbar";

interface DemoModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchMode: (mode: ModalMode) => void;
}

export default function DemoModal({
  mode,
  onClose,
  onSwitchMode,
}: DemoModalProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Product Manager");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSwitchMode = (nextMode: ModalMode) => {
    setSubmitted(false);
    onSwitchMode(nextMode);
  };

  useEffect(() => {
    if (!mode) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mode, onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-navy/50 backdrop-blur-xs p-4"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative w-full max-w-md rounded-[28px] border border-border-subtle bg-surface p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-on-surface-muted hover:bg-surface-alt hover:text-on-surface transition-colors cursor-pointer"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {mode === "video" ? (
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-royal-blue-deep">
                  Product Walkthrough
                </span>
                <h2
                  id="modal-title"
                  className="mt-3 text-xl font-extrabold tracking-tight text-on-surface"
                >
                  See HireFlow AI in action
                </h2>
                <p className="mt-2 text-sm text-on-surface-muted leading-relaxed">
                  Watch how a recruiter screens 12 PDF resumes, reviews
                  explainable match breakdowns, and approves interviews with a
                  single click.
                </p>
                <div className="mt-5 rounded-2xl bg-midnight-navy p-5 text-white space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary-accent">
                    <span className="h-2 w-2 rounded-full bg-primary-accent" />
                    Agent Run Preview
                  </div>
                  <div className="space-y-2 text-xs text-white/85">
                    <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                      <span>1. Parse 12 uploaded CVs</span>
                      <span className="font-bold text-primary-accent">
                        Done · 4s
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2">
                      <span>2. Score criteria &amp; skill gaps</span>
                      <span className="font-bold text-primary-accent">
                        Done · 6s
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-warning-bg px-3 py-2 text-on-warning-bg font-semibold">
                      <span>3. Draft 3 interview invites</span>
                      <span>Awaiting Approval</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSwitchMode("demo")}
                  className="mt-5 w-full rounded-full bg-primary-accent py-2.5 text-sm font-bold text-on-primary-accent hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  Try Interactive Demo Free →
                </button>
              </div>
            ) : (
              <div>
                <div className="inline-flex rounded-full bg-surface-alt border border-border-subtle p-1">
                  <button
                    type="button"
                    onClick={() => handleSwitchMode("demo")}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      mode === "demo"
                        ? "bg-midnight-navy text-white"
                        : "text-on-surface-muted hover:text-on-surface"
                    }`}
                  >
                    Try Free Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchMode("login")}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      mode === "login"
                        ? "bg-midnight-navy text-white"
                        : "text-on-surface-muted hover:text-on-surface"
                    }`}
                  >
                    Log In
                  </button>
                </div>

                <h2
                  id="modal-title"
                  className="mt-4 text-xl font-extrabold tracking-tight text-on-surface"
                >
                  {mode === "demo"
                    ? "Start your free HR demo"
                    : "Welcome back to HireFlow AI"}
                </h2>
                <p className="mt-1.5 text-sm text-on-surface-muted">
                  {mode === "demo"
                    ? "Preview batch CV screening and explainable scoring in under two minutes."
                    : "Sign in to review candidate rankings and pending interview approvals."}
                </p>

                {submitted ? (
                  <div className="mt-5 rounded-2xl border border-emerald-200 bg-success-bg p-4 text-on-success-bg">
                    <p className="text-sm font-bold">
                      {mode === "demo"
                        ? "Demo workspace ready!"
                        : "Sign-in request recorded"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {mode === "demo"
                        ? `Sample screening for "${role}" would be sent to ${email}. (UI preview only — no backend connected yet.)`
                        : `Authentication for ${email} is not yet connected in this frontend preview.`}
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-3 rounded-full bg-on-success-bg px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Back to Home
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="hireflow-email"
                        className="block text-xs font-semibold text-on-surface mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="hireflow-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="hr@company.com"
                        className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 focus:border-royal-blue focus:outline-none"
                      />
                    </div>

                    {mode === "demo" ? (
                      <div>
                        <label
                          htmlFor="hireflow-role"
                          className="block text-xs font-semibold text-on-surface mb-1.5"
                        >
                          Sample Hiring Role
                        </label>
                        <input
                          id="hireflow-role"
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. Frontend Engineer"
                          className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 focus:border-royal-blue focus:outline-none"
                        />
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor="hireflow-password"
                          className="block text-xs font-semibold text-on-surface mb-1.5"
                        >
                          Password
                        </label>
                        <input
                          id="hireflow-password"
                          type="password"
                          required
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 focus:border-royal-blue focus:outline-none"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-full bg-primary-accent py-2.5 text-sm font-bold text-on-primary-accent hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer"
                    >
                      {mode === "demo" ? "Launch Demo Preview →" : "Log In →"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}