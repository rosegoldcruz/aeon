"use client";

import React, { useMemo, useRef } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, PointsMaterial } from "three";
import { useFrame } from "@react-three/fiber";

import { useAeonScroll } from "@/components/ScrollNarrative";
import { usePerformance } from "@/components/PerformanceGovernor";

export default function ParticleBackground() {
  const { settings } = usePerformance();
  const { velocity } = useAeonScroll();

  const geo = useMemo(() => {
    const g = new BufferGeometry();
    const count = Math.max(120, settings.particles);

    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.5 + r * 7.5;

      positions[i * 3 + 0] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = -Math.random() * 16;

      speeds[i] = 0.15 + Math.random() * 0.85;
    }

    g.setAttribute("position", new BufferAttribute(positions, 3));
    g.setAttribute("speed", new BufferAttribute(speeds, 1));

    return g;
  }, [settings.particles]);

  const mat = useMemo(() => {
    const m = new PointsMaterial({
      size: settings.isMobile ? 0.018 : 0.022,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: AdditiveBlending,
      color: new Color(0xd8b45b),
      sizeAttenuation: true,
    });
    return m;
  }, [settings.isMobile]);

  const pointsRef = useRef<any>(null);

  useFrame((_, delta) => {
    const points = pointsRef.current;
    if (!points) return;

    const g = points.geometry as BufferGeometry;
    const pos = g.getAttribute("position") as BufferAttribute;
    const speed = g.getAttribute("speed") as BufferAttribute;

    const vel = Math.min(2.5, Math.abs(velocity) / 50);

    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i) + delta * (0.35 + speed.getX(i) * 0.7 + vel * 0.9);

      if (z > 2) {
        pos.setZ(i, -16 - Math.random() * 10);
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.5 + Math.random() * 10;
        pos.setX(i, Math.cos(angle) * radius);
        pos.setY(i, (Math.random() - 0.5) * 6);
      } else {
        pos.setZ(i, z);
      }
    }

    pos.needsUpdate = true;

    points.rotation.y += delta * 0.04;
  });

  return <points ref={pointsRef} geometry={geo} material={mat} position={[0, 0, 0]} />;
}
