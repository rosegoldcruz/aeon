"use client";

import React, { useEffect, useRef, useState } from "react";

import { usePerformance } from "@/components/PerformanceGovernor";

export default function GyroTilt({ children }: { children: React.ReactNode }) {
  const { settings } = usePerformance();
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!settings.isMobile || settings.motionScale <= 0.3) {
      el.style.transform = "";
      return;
    }

    let rx = 0;
    let ry = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    const apply = () => {
      rx += (tx - rx) * 0.12;
      ry += (ty - ry) * 0.12;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
      raf = window.requestAnimationFrame(apply);
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      const beta = e.beta ?? 0;
      const gamma = e.gamma ?? 0;

      const cap = 5;
      tx = Math.max(-cap, Math.min(cap, (beta / 90) * cap));
      ty = Math.max(-cap, Math.min(cap, (gamma / 90) * cap));
    };

    const start = async () => {
      if (enabled) return;

      try {
        const anyDeviceOrientationEvent = DeviceOrientationEvent as any;
        if (typeof anyDeviceOrientationEvent?.requestPermission === "function") {
          const res = await anyDeviceOrientationEvent.requestPermission();
          if (res !== "granted") return;
        }

        window.addEventListener("deviceorientation", onOrientation, { passive: true });
        raf = window.requestAnimationFrame(apply);
        setEnabled(true);
      } catch {
        return;
      }
    };

    const onFirst = () => {
      start();
      window.removeEventListener("pointerdown", onFirst);
    };

    window.addEventListener("pointerdown", onFirst);

    return () => {
      window.removeEventListener("pointerdown", onFirst);
      window.removeEventListener("deviceorientation", onOrientation);
      window.cancelAnimationFrame(raf);
      el.style.transform = "";
      setEnabled(false);
    };
  }, [enabled, settings.isMobile, settings.motionScale]);

  return <div ref={ref}>{children}</div>;
}
