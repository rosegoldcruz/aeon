"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import { usePerformance } from "@/components/PerformanceGovernor";

export function Magnetic({ children, strength = 12 }: { children: React.ReactNode; strength?: number }) {
  const { settings } = usePerformance();
  const ref = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 320, damping: 22, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 320, damping: 22, mass: 0.7 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (settings.isMobile || settings.motionScale <= 0.3) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;

      x.set(dx * strength);
      y.set(dy * strength);
    };

    const onLeave = () => {
      x.set(0);
      y.set(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [settings.isMobile, settings.motionScale, strength, x, y]);

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} className="inline-block will-change-transform">
      {children}
    </motion.div>
  );
}

export default function MagneticCursor() {
  const { settings } = usePerformance();

  useEffect(() => {
    if (settings.isMobile) return;

    const root = document.documentElement;

    const onMove = (e: PointerEvent) => {
      root.style.setProperty("--aeon-cx", `${e.clientX}px`);
      root.style.setProperty("--aeon-cy", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [settings.isMobile]);

  const overlayStyle = useMemo(
    () => ({
      WebkitMaskImage:
        "radial-gradient(240px 240px at var(--aeon-cx) var(--aeon-cy), rgba(255,255,255,1), rgba(255,255,255,0) 72%)",
      maskImage:
        "radial-gradient(240px 240px at var(--aeon-cx) var(--aeon-cy), rgba(255,255,255,1), rgba(255,255,255,0) 72%)",
    }),
    []
  );

  if (settings.isMobile || settings.motionScale <= 0.3) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[60]"
      style={{
        ...overlayStyle,
        opacity: 0.95,
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(600px_420px_at_50%_20%,rgba(216,180,91,0.12),transparent_62%)]" />
    </motion.div>
  );
}
