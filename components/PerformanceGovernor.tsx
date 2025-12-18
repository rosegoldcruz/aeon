"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getGPUTier } from "detect-gpu";

import { computePerformanceSettings, type PerformanceSettings, type PerformanceTier } from "@/lib/performance";
import { getPrefersReducedMotion } from "@/lib/motion";

type PerformanceContextValue = {
  settings: PerformanceSettings;
};

const PerformanceContext = createContext<PerformanceContextValue | null>(null);

const getTierFromGpu = (gpuTier?: number): PerformanceTier => {
  if (!gpuTier || Number.isNaN(gpuTier)) return "mid";
  if (gpuTier <= 1) return "low";
  if (gpuTier === 2) return "mid";
  return "high";
};

export const usePerformance = () => {
  const ctx = useContext(PerformanceContext);
  if (!ctx) {
    throw new Error("usePerformance must be used within PerformanceGovernor");
  }
  return ctx;
};

export default function PerformanceGovernor({ children }: { children: React.ReactNode }) {
  const [width, setWidth] = useState(1200);
  const [dpr, setDpr] = useState(1);
  const [gpuTier, setGpuTier] = useState<PerformanceTier>("mid");
  const [batterySave, setBatterySave] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setPrefersReducedMotion(getPrefersReducedMotion());

    const onResize = () => {
      setWidth(window.innerWidth);
      setDpr(window.devicePixelRatio || 1);
    };

    onResize();
    window.addEventListener("resize", onResize, { passive: true });

    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let cancelled = false;

    getGPUTier({
      mobileTiers: [0, 1, 2, 3],
      desktopTiers: [0, 1, 2, 3],
    })
      .then((res) => {
        if (cancelled) return;
        setGpuTier(getTierFromGpu(res.tier));
      })
      .catch(() => {
        if (cancelled) return;
        setGpuTier("mid");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const navAny = navigator as any;
    if (!navAny?.getBattery) return;

    let battery: any;
    let onBatteryUpdate: (() => void) | null = null;
    let mounted = true;

    navAny
      .getBattery()
      .then((b: any) => {
        if (!mounted) return;
        battery = b;

        const apply = () => {
          setBatterySave(Boolean(battery?.savingMode) || (battery?.level != null && battery.level < 0.2));
        };

        onBatteryUpdate = apply;

        apply();
        battery.addEventListener?.("levelchange", apply);
        battery.addEventListener?.("chargingchange", apply);
      })
      .catch(() => {});

    return () => {
      mounted = false;
      if (!battery) return;
      if (onBatteryUpdate) {
        battery.removeEventListener?.("levelchange", onBatteryUpdate);
        battery.removeEventListener?.("chargingchange", onBatteryUpdate);
      }
    };
  }, []);

  const settings = useMemo(
    () =>
      computePerformanceSettings({
        width,
        dpr,
        tier: gpuTier,
        batterySave,
        prefersReducedMotion,
      }),
    [batterySave, dpr, gpuTier, prefersReducedMotion, width]
  );

  const value = useMemo<PerformanceContextValue>(() => ({ settings }), [settings]);

  return <PerformanceContext.Provider value={value}>{children}</PerformanceContext.Provider>;
}
