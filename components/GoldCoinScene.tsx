"use client";

import React, { useMemo, useRef } from "react";
import { Color, Mesh, MeshStandardMaterial } from "three";
import { Float } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";

import { useAeonScroll } from "@/components/ScrollNarrative";
import { usePerformance } from "@/components/PerformanceGovernor";

export default function GoldCoinScene() {
  const { settings } = usePerformance();
  const { progress, velocity } = useAeonScroll();
  const meshRef = useRef<Mesh | null>(null);

  const mat = useMemo(
    () =>
      new MeshStandardMaterial({
        color: new Color("#d8b45b"),
        metalness: 0.95,
        roughness: 0.25,
        emissive: new Color("#1b1206"),
        emissiveIntensity: 0.35,
      }),
    []
  );

  const { camera } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    const drift = 0.2 * (settings.motionScale || 1);
    camera.position.z = 7.2 - progress * 1.35;
    camera.position.x = Math.sin(t * 0.12) * drift;
    camera.position.y = Math.cos(t * 0.1) * drift * 0.6;
    camera.lookAt(0, 0.2, 0);

    const m = meshRef.current;
    if (m) {
      m.rotation.y += delta * (0.35 + Math.min(1.5, Math.abs(velocity) / 220));
      m.rotation.x = Math.sin(t * 0.35) * 0.12;
      m.position.y = Math.sin(t * 0.55) * 0.12;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 6]} intensity={1.35} color={"#fff7e0"} />
      <directionalLight position={[-6, 1.5, 3]} intensity={0.75} color={"#d8b45b"} />
      <pointLight position={[0, -2, 2]} intensity={0.35} color={"#301a08"} />

      <fog attach="fog" args={["#050506", 4, 20]} />

      <Float speed={0.75} rotationIntensity={0.35} floatIntensity={0.25}>
        <mesh ref={meshRef} position={[0, 0.15, 0]} material={mat}>
          <cylinderGeometry args={[1.15, 1.15, 0.25, 80, 1, false]} />
        </mesh>
      </Float>
    </group>
  );
}
