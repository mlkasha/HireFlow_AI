"use client";

import React, { useState } from "react";
import Navbar, { type ModalMode } from "@/components/landing/Navbar";

export default function LandingPage() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <div className="bg-surface text-on-surface font-sans antialiased selection:bg-primary-accent selection:text-on-primary-accent scroll-smooth">
      <Navbar onOpenModal={setModalMode} />
    </div>
  );
}