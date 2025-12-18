"use client";

import React, { useMemo, useRef } from "react";
import { AdditiveBlending, DoubleSide, ShaderMaterial } from "three";
import { useFrame } from "@react-three/fiber";

import { useAeonScroll } from "@/components/ScrollNarrative";
import { usePerformance } from "@/components/PerformanceGovernor";

const vert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const frag = `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform float uVelocity;
uniform float uIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(1.6, 1.0);

  float v = clamp(abs(uVelocity) / 120.0, 0.0, 1.0);
  float t = uTime * (0.08 + v * 0.12);

  p += vec2(0.12, -0.08) * t;

  float flow = fbm(p * 2.2 + vec2(0.0, t * 0.8));
  float ridges = fbm(p * 4.0 - flow * 1.6 + vec2(t * 0.15, -t * 0.1));

  float vignette = smoothstep(0.95, 0.25, length(uv - 0.5));

  vec3 gold = vec3(0.847, 0.706, 0.356);
  vec3 shadow = vec3(0.02, 0.02, 0.03);

  float energy = smoothstep(0.25, 0.95, flow) * 0.65 + smoothstep(0.4, 0.95, ridges) * 0.35;

  float alpha = energy * 0.28 * vignette * uIntensity;
  vec3 col = mix(shadow, gold, energy);

  col += gold * (0.15 * ridges) * uIntensity;

  gl_FragColor = vec4(col, alpha);
}
`;

export default function NebulaShader() {
  const { settings } = usePerformance();
  const { velocity } = useAeonScroll();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uIntensity: { value: 1 },
    }),
    []
  );

  const matRef = useRef<ShaderMaterial | null>(null);

  useFrame((state) => {
    const m = matRef.current;
    if (!m) return;
    m.uniforms.uTime.value = state.clock.elapsedTime;
    m.uniforms.uVelocity.value = velocity;
    m.uniforms.uIntensity.value = Math.max(0.0, settings.shaderScale);
  });

  return (
    <mesh position={[0, 0, -12]}>
      <planeGeometry args={[40, 24, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vert}
        fragmentShader={frag}
        transparent
        depthWrite={false}
        side={DoubleSide}
        blending={AdditiveBlending}
      />
    </mesh>
  );
}
