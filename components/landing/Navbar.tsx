"use client";

import React, { useState } from "react";
import Link from "next/link";

export type ModalMode = "login" | "demo" | "video" | null;

interface NavbarProps {
  onOpenModal: (mode: ModalMode) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-border-subtle/80">
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-midnight-navy shadow-xs">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                fill="#DDF85A"
              />
              <circle cx="12" cy="12" r="2.2" fill="#0F172A" />
            </svg>
          </span>
          <span className="font-bold text-[17px] tracking-tight text-on-surface">HireFlow AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          <a href="#features" className="text-[13.5px] font-semibold text-on-surface-muted hover:text-on-surface transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-[13.5px] font-semibold text-on-surface-muted hover:text-on-surface transition-colors">
            How It Works
          </a>
          <a href="#human-in-the-loop" className="text-[13.5px] font-semibold text-on-surface-muted hover:text-on-surface transition-colors">
            Human-in-the-Loop
          </a>
          <a href="#for-smes" className="text-[13.5px] font-semibold text-on-surface-muted hover:text-on-surface transition-colors">
            For SMEs
          </a>
        </nav>

        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal("login")}
            className="inline-flex items-center justify-center bg-surface text-on-surface border border-border-subtle rounded-full px-5 py-2 text-[13px] font-semibold hover:bg-surface-alt transition-colors cursor-pointer"
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => onOpenModal("demo")}
            className="inline-flex items-center justify-center gap-2 bg-primary-accent text-on-primary-accent rounded-full px-5 py-2 text-[13px] font-bold hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span>Sign In / Try Demo</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-subtle bg-surface text-on-surface cursor-pointer"
        >
          {mobileNavOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileNavOpen && (
        <div className="md:hidden border-t border-border-subtle bg-surface px-6 py-4 flex flex-col gap-4">
          <a href="#features" onClick={() => setMobileNavOpen(false)} className="text-sm font-semibold text-on-surface">
            Features
          </a>
          <a href="#how-it-works" onClick={() => setMobileNavOpen(false)} className="text-sm font-semibold text-on-surface">
            How It Works
          </a>
          <a href="#human-in-the-loop" onClick={() => setMobileNavOpen(false)} className="text-sm font-semibold text-on-surface">
            Human-in-the-Loop
          </a>
          <a href="#for-smes" onClick={() => setMobileNavOpen(false)} className="text-sm font-semibold text-on-surface">
            For SMEs
          </a>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => onOpenModal("login")}
              className="bg-surface text-on-surface border border-border-subtle rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("demo")}
              className="bg-primary-accent text-on-primary-accent rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Sign In / Try Demo →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}