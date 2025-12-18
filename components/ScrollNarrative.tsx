"use client";

import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { usePerformance } from "@/components/PerformanceGovernor";

gsap.registerPlugin(ScrollTrigger);

type ScrollContextValue = {
  progress: number;
  scrollY: number;
  velocity: number;
};

const ScrollContext = createContext<ScrollContextValue | null>(null);

export const useAeonScroll = () => {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useAeonScroll must be used within ScrollProvider");
  return ctx;
};

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const { settings } = usePerformance();
  const [state, setState] = useState<ScrollContextValue>({ progress: 0, scrollY: 0, velocity: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (settings.motionScale <= 0.3) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", (e: any) => {
      const p = typeof e?.progress === "number" ? e.progress : 0;

      const near = (center: number, width: number) => {
        const d = Math.abs(p - center);
        const x = Math.max(0, 1 - d / width);
        return x * x * (3 - 2 * x);
      };

      const slowA = near(0.42, 0.11);
      const slowB = near(0.78, 0.09);
      const slow = Math.min(0.85, (slowA + slowB) * 0.55);

      (lenis as any).options.lerp = 0.075 - 0.03 * slow;

      setState({
        progress: p,
        scrollY: typeof e?.scroll === "number" ? e.scroll : window.scrollY,
        velocity: typeof e?.velocity === "number" ? e.velocity : 0,
      });

      ScrollTrigger.update();
    });

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (typeof value === "number") {
          lenis.scrollTo(value, { immediate: true });
          return;
        }
        return window.scrollY;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    ScrollTrigger.defaults({ scroller: document.documentElement });

    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [settings.motionScale]);

  const value = useMemo(() => state, [state]);

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

export default function ScrollNarrative({ rootSelector = "[data-aeon-narrative]" }: { rootSelector?: string }) {
  const { settings } = usePerformance();

  useEffect(() => {
    const root = document.querySelector(rootSelector) as HTMLElement | null;
    if (!root) return;

    const beats = Array.from(root.querySelectorAll<HTMLElement>("[data-beat]"));
    if (beats.length === 0) return;

    const ctx = gsap.context(() => {
      beats.forEach((beat) => {
        gsap.fromTo(
          beat,
          { opacity: 0, y: 24, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "power3.out",
            duration: 1.1 * settings.motionScale,
            scrollTrigger: {
              trigger: beat,
              start: "top 72%",
              end: "bottom 35%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [rootSelector, settings.motionScale]);

  return null;
}
