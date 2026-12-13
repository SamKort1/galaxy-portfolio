export type Quality = {
  tier: "low" | "medium" | "high";
  marchSteps: number;
  fbmOctaves: number;
  dprMax: number;
  dust: number;
  bloom: boolean;
};

const TIERS: Record<Quality["tier"], Quality> = {
  low: { tier: "low", marchSteps: 64, fbmOctaves: 3, dprMax: 1, dust: 500, bloom: true },
  medium: { tier: "medium", marchSteps: 96, fbmOctaves: 4, dprMax: 1.5, dust: 1100, bloom: true },
  high: { tier: "high", marchSteps: 128, fbmOctaves: 5, dprMax: 1.75, dust: 1800, bloom: true },
};

/** Rough capability guess; `PerformanceMonitor` still trims dpr at runtime. */
export function detectQuality(): Quality {
  if (typeof window === "undefined") return TIERS.medium;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  if (coarse || small) return cores >= 8 ? TIERS.medium : TIERS.low;
  if (cores >= 8) return TIERS.high;
  return TIERS.medium;
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}
