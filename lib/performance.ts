export type PerformanceTier = "low" | "mid" | "high";

export type PerformanceSettings = {
  tier: PerformanceTier;
  isMobile: boolean;
  dpr: number;
  particles: number;
  shaderScale: number;
  motionScale: number;
  enableShaders: boolean;
};

export const computePerformanceSettings = (args: {
  width: number;
  dpr: number;
  tier: PerformanceTier;
  batterySave: boolean;
  prefersReducedMotion: boolean;
}): PerformanceSettings => {
  const isMobile = args.width < 768;

  const baseDpr = isMobile ? Math.min(1.5, args.dpr) : Math.min(2, args.dpr);

  const tierPenalty = args.tier === "low" ? 0.75 : args.tier === "mid" ? 0.9 : 1;
  const batteryPenalty = args.batterySave ? 0.8 : 1;
  const motionPenalty = args.prefersReducedMotion ? 0.25 : 1;

  const motionScale = Math.max(0.25, tierPenalty * batteryPenalty * motionPenalty);

  const enableShaders = !isMobile && args.tier !== "low" && !args.batterySave && !args.prefersReducedMotion;

  const shaderScale = enableShaders ? 1 * tierPenalty * batteryPenalty : 0;

  const particlesBase = args.tier === "low" ? 420 : args.tier === "mid" ? 900 : 1600;
  const particles = Math.floor(particlesBase * (isMobile ? 0.55 : 1) * tierPenalty * batteryPenalty);

  return {
    tier: args.tier,
    isMobile,
    dpr: Math.max(1, baseDpr * tierPenalty * batteryPenalty),
    particles,
    shaderScale,
    motionScale,
    enableShaders,
  };
};
