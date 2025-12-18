"use client";

import React from "react";

import PerformanceGovernor from "@/components/PerformanceGovernor";
import { ScrollProvider } from "@/components/ScrollNarrative";
import AeonStage from "@/components/AeonStage";
import GyroTilt from "@/components/GyroTilt";
import RouteTransition from "@/components/RouteTransition";
import MagneticCursor from "@/components/MagneticCursor";
import RadialMobileNav from "@/components/RadialMobileNav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <PerformanceGovernor>
      <ScrollProvider>
        <div className="aeon-3d">
          <AeonStage />
        </div>

        <div className="aeon-ui min-h-[100svh]">
          <MagneticCursor />
          <RadialMobileNav />

          <GyroTilt>
            <RouteTransition>{children}</RouteTransition>
          </GyroTilt>
        </div>
      </ScrollProvider>
    </PerformanceGovernor>
  );
}
