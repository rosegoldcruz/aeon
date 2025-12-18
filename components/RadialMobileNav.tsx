"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { usePerformance } from "@/components/PerformanceGovernor";

type Item = { label: string; href: string };

export default function RadialMobileNav() {
  const { settings } = usePerformance();
  const [open, setOpen] = useState(false);

  const items = useMemo<Item[]>(
    () => [
      { label: "Entrance", href: "/" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Visualizer", href: "/dashboard" },
      { label: "Sim", href: "/dashboard" },
    ],
    []
  );

  if (!settings.isMobile) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      <button
        onClick={() => setOpen((v) => !v)}
        className="h-14 w-14 rounded-full bg-black/55 backdrop-blur-xl border border-white/10 text-[12px] tracking-wide text-white"
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="pointer-events-auto absolute bottom-16 right-0"
          >
            <div className="relative h-44 w-44">
              {items.map((item, i) => {
                const angle = (Math.PI * 0.9 * i) / (items.length - 1) + Math.PI * 0.05;
                const r = 82;
                const x = Math.cos(angle) * r;
                const y = -Math.sin(angle) * r;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.9 }}
                    animate={{ opacity: 1, x, y, scale: 1 }}
                    exit={{ opacity: 0, x: 0, y: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: i * 0.03 }}
                    className="absolute bottom-0 right-0"
                  >
                    <Link
                      onClick={() => setOpen(false)}
                      href={item.href}
                      className="flex h-11 w-24 items-center justify-center rounded-full bg-black/45 backdrop-blur-xl border border-white/10 text-[12px] text-white/90"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
