"use client";

import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";

import GoldCoinScene from "@/components/GoldCoinScene";
import NebulaShader from "@/components/NebulaShader";
import ParticleBackground from "@/components/ParticleBackground";
import { usePerformance } from "@/components/PerformanceGovernor";

function StaticFallback() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(900px_700px_at_50%_0%,rgba(216,180,91,0.12),transparent_66%),linear-gradient(180deg,#060607,#030304)]" />
  );
}

export default function AeonStage() {
  const { settings } = usePerformance();

  const dpr = useMemo(() => [1, settings.dpr] as [number, number], [settings.dpr]);

  if (!settings.enableShaders) {
    return <StaticFallback />;
  }

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 7.2], fov: 44 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <NebulaShader />
        <ParticleBackground />
        <GoldCoinScene />
      </Suspense>
    </Canvas>
  );
}
