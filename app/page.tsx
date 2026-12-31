"use client";

import React, { useState } from "react";
import SmoothScroll from "@/components/landing/SmoothScroll";
import Navbar, { type ModalMode } from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import MetricsAndFooter from "@/components/landing/MetricsAndFooter";
import AuthModal from "@/components/landing/AuthModal";

export default function LandingPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-surface text-on-surface font-sans antialiased selection:bg-primary-accent selection:text-on-primary-accent">
        <Navbar onOpenModal={setModalMode} />
        <main>
          <HeroSection onOpenModal={setModalMode} />
          <FeaturesSection onOpenModal={setModalMode} />
          <MetricsAndFooter onOpenModal={setModalMode} />
        </main>
        <AuthModal
          mode={modalMode}
          onClose={() => setModalMode(null)}
          onSwitchMode={setModalMode}
        />
      </div>
    </SmoothScroll>
  );
}