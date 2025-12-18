"use client";

import Link from "next/link";
import React, { useMemo } from "react";
import { motion } from "framer-motion";

import { containerStagger, lineReveal } from "@/lib/motion";
import { Magnetic } from "@/components/MagneticCursor";
import { usePerformance } from "@/components/PerformanceGovernor";

export default function HeroDungeon() {
  const { settings } = usePerformance();

  const headline = useMemo(() => ["AEON", "Advanced Efficient Optimized Network"], []);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(900px_700px_at_50%_0%,rgba(216,180,91,0.10),transparent_65%)]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 aeon-perspective">
        <motion.div
          variants={containerStagger}
          initial="hidden"
          animate="show"
          className="space-y-6 aeon-depth-plane"
        >
          <motion.div variants={lineReveal} className="relative">
            <h1 className="text-balance text-5xl md:text-7xl font-semibold tracking-[-0.04em]">
              <span className="aeon-matte">{headline[0]}</span>
              <span className="aeon-spotlight" aria-hidden>
                {headline[0]}
              </span>
            </h1>
          </motion.div>

          <motion.p variants={lineReveal} className="max-w-xl text-sm md:text-base text-white/75">
            {headline[1]}
          </motion.p>

          <motion.div variants={lineReveal} className="flex flex-wrap items-center gap-3 pt-6">
            <Magnetic>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-full bg-[rgba(216,180,91,0.12)] border border-[rgba(216,180,91,0.25)] px-6 py-3 text-sm text-white/90 backdrop-blur-xl"
              >
                Enter Control Room
              </Link>
            </Magnetic>

            <button
              className="rounded-full border border-white/10 bg-black/35 px-6 py-3 text-sm text-white/70 backdrop-blur-xl"
              onClick={() => window.scrollTo({ top: window.innerHeight * 1.15, behavior: settings.motionScale <= 0.3 ? "auto" : "smooth" })}
            >
              Descend
            </button>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex items-center justify-center">
        <div className="text-[11px] tracking-[0.24em] text-white/45">SCROLL</div>
      </div>
    </section>
  );
}
