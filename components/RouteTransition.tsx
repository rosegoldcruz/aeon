"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { usePerformance } from "@/components/PerformanceGovernor";

export default function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { settings } = usePerformance();

  const duration = 0.45 * settings.motionScale;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { duration, ease: [0.22, 0.9, 0.2, 1] } }}
        exit={{ opacity: 0, y: 20, transition: { duration: Math.max(0.18, duration * 0.75), ease: [0.22, 0.9, 0.2, 1] } }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
