import { useState } from "react";
import { Instagram, Mail } from "lucide-react";
import { HeroDitheringCard } from "./ui/hero-dithering-card";

export function FooterSection() {
  return (
    <section className="relative min-h-screen w-full bg-[var(--ink-black)] flex items-center justify-center overflow-hidden">
      <HeroDitheringCard />
    </section>
  );
}
