"use client";

import Link from "next/link";
import React, { useMemo } from "react";
import { motion } from "framer-motion";

import { Magnetic } from "@/components/MagneticCursor";
import { usePerformance } from "@/components/PerformanceGovernor";

type Tile = { title: string; subtitle: string };

function TileCard({ title, subtitle }: Tile) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 240, damping: 22, mass: 0.7 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl"
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(700px_420px_at_50%_0%,rgba(216,180,91,0.10),transparent_60%)]" />
      <div className="relative p-6">
        <div className="text-[11px] tracking-[0.22em] text-white/45">MODULE</div>
        <div className="mt-3 text-lg font-medium text-white/90">{title}</div>
        <div className="mt-2 text-sm text-white/55">{subtitle}</div>
        <div className="mt-6 h-px w-full bg-white/10" />
        <div className="mt-4 text-xs text-white/40">placeholder</div>
      </div>
    </motion.div>
  );
}

export default function DashboardRoom() {
  const { settings } = usePerformance();

  const tiles = useMemo<Tile[]>(
    () => [
      { title: "Visualizer", subtitle: "State / fields / renders" },
      { title: "Generator", subtitle: "Emit structures" },
      { title: "Simulation", subtitle: "Time-step controls" },
      { title: "System", subtitle: "Constraints + tuning" },
      { title: "Vault", subtitle: "Artifacts" },
      { title: "Console", subtitle: "Signals" },
    ],
    []
  );

  return (
    <div className="min-h-[100svh] px-6 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] tracking-[0.26em] text-white/40">AEON OS</div>
            <div className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white/90">Control Room</div>
          </div>

          <div className="flex items-center gap-3">
            <Magnetic>
              <Link
                href="/"
                className="rounded-full border border-white/10 bg-black/35 px-5 py-2.5 text-sm text-white/70 backdrop-blur-xl"
              >
                Exit
              </Link>
            </Magnetic>

            <div className="hidden md:block rounded-full border border-[rgba(216,180,91,0.2)] bg-[rgba(216,180,91,0.08)] px-4 py-2 text-[12px] text-white/70 backdrop-blur-xl">
              tier: {settings.tier}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t) => (
            <TileCard key={t.title} title={t.title} subtitle={t.subtitle} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/25 p-6 backdrop-blur-xl">
          <div className="text-[11px] tracking-[0.22em] text-white/45">EXTENSIBLE AREA</div>
          <div className="mt-3 text-sm text-white/55">reserve for real tools</div>
          <div className="mt-6 h-40 rounded-xl border border-white/10 bg-black/20" />
        </div>
      </div>
    </div>
  );
}
