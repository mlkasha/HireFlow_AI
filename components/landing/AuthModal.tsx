"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { ModalMode } from "@/components/landing/Navbar";

interface AuthModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchMode: (mode: ModalMode) => void;
}

export default function AuthModal({
  mode,
  onClose,
  onSwitchMode,
}: AuthModalProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isSignUp = mode === "demo";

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

  const handleDemoAccount = () => {
    setSubmitted(false);
    onClose();
    router.push("/dashboard");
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
                  Create Free Account →
                </button>
              </div>
            ) : (
              <div>
                {/* Tab Switcher: Log In & Sign Up */}
                <div className="inline-flex rounded-full bg-surface-alt border border-border-subtle p-1">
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
                  <button
                    type="button"
                    onClick={() => handleSwitchMode("demo")}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      isSignUp
                        ? "bg-midnight-navy text-white"
                        : "text-on-surface-muted hover:text-on-surface"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <h2
                  id="modal-title"
                  className="mt-4 text-xl font-extrabold tracking-tight text-on-surface"
                >
                  {isSignUp
                    ? "Create your HR account"
                    : "Welcome back to HireFlow AI"}
                </h2>
                <p className="mt-1.5 text-sm text-on-surface-muted">
                  {isSignUp
                    ? "Start screening CVs with explainable AI and one-click approvals."
                    : "Sign in to review candidate rankings and pending interview approvals."}
                </p>

                {submitted ? (
                  <div className="mt-5 rounded-2xl border border-emerald-200 bg-success-bg p-4 text-on-success-bg">
                    <p className="text-sm font-bold">
                      {isSignUp
                        ? "Account request recorded!"
                        : "Sign-in request recorded"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {`Authentication for ${email} is ready to be connected to Supabase Auth.`}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Link
                        href="/dashboard"
                        onClick={handleClose}
                        className="inline-flex items-center justify-center rounded-full bg-primary-accent px-4 py-1.5 text-xs font-bold text-on-primary-accent hover:scale-[1.02] transition-transform"
                      >
                        Go to Dashboard →
                      </Link>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="rounded-full bg-on-success-bg px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
                      >
                        Back to Home
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                      {isSignUp && (
                        <div>
                          <label
                            htmlFor="hireflow-name"
                            className="block text-xs font-semibold text-on-surface mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="hireflow-name"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="e.g. Aulia Rahman"
                            className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 focus:border-royal-blue focus:outline-none"
                          />
                        </div>
                      )}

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
                          minLength={6}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 focus:border-royal-blue focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-full bg-primary-accent py-2.5 text-sm font-bold text-on-primary-accent hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer"
                      >
                        {isSignUp ? "Create Account →" : "Log In →"}
                      </button>
                    </form>

                    {/* Divider + Quick Demo Account */}
                    <div className="mt-4 flex items-center gap-3">
                      <span className="h-px flex-1 bg-border-subtle" />
                      <span className="text-[11px] font-medium text-on-surface-muted">
                        or
                      </span>
                      <span className="h-px flex-1 bg-border-subtle" />
                    </div>

                    <button
                      type="button"
                      onClick={handleDemoAccount}
                      className="mt-4 w-full rounded-full border border-border-subtle bg-surface-alt py-2.5 text-xs font-bold text-on-surface hover:bg-surface transition-colors cursor-pointer"
                    >
                      Continue with Demo Account
                    </button>
                  </>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}