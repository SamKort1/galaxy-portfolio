import type { ChapterId } from "@/lib/scroll";

/**
 * One camera "shot" per chapter of the page. The rig blends between
 * neighbouring shots as a chapter scrolls into view, so the page reads as a
 * single continuous take around the black hole.
 */
export type Shot = {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  /** Accretion disk brightness. */
  disk: number;
  stars: number;
  nebula: number;
  /** 0 → 1 visibility of the orbiting pipeline. */
  orbit: number;
};

const wide: Record<ChapterId, Shot> = {
  hero: { pos: [0, 2.5, 27], look: [0, -3.1, 0], fov: 32, disk: 1, stars: 1, nebula: 1, orbit: 0 },
  about: { pos: [7, 4.2, 28], look: [-10.5, -0.4, 0], fov: 32, disk: 0.8, stars: 1, nebula: 1, orbit: 0 },
  work: { pos: [2, 12, 54], look: [-16, 3, 0], fov: 30, disk: 0.55, stars: 1.15, nebula: 1.25, orbit: 0 },
  ai: { pos: [0, 28.7, 41], look: [-7.5, -1.5, 0], fov: 34, disk: 0.5, stars: 0.8, nebula: 0.7, orbit: 1 },
  path: { pos: [-23.5, 7.5, 33.5], look: [8.5, 0.7, 9.4], fov: 32, disk: 0.8, stars: 1, nebula: 1, orbit: 0.2 },
  contact: { pos: [0, 0.75, 11.5], look: [0, 0, 0], fov: 42, disk: 0.6, stars: 1, nebula: 0.8, orbit: 0 },
};

/** Portrait screens: keep the hole centred and pull the camera back. */
const tall: Record<ChapterId, Shot> = {
  hero: { pos: [0, 3.4, 52], look: [0, -8, 0], fov: 36, disk: 1, stars: 1, nebula: 1, orbit: 0 },
  about: { pos: [5, 5.5, 58], look: [0, -17, 0], fov: 36, disk: 0.55, stars: 1, nebula: 1, orbit: 0 },
  work: { pos: [0, 14, 84], look: [0, -22, 0], fov: 36, disk: 0.4, stars: 1.1, nebula: 1.2, orbit: 0 },
  ai: { pos: [0, 44, 66], look: [0, -24, 0], fov: 38, disk: 0.5, stars: 0.8, nebula: 0.7, orbit: 1 },
  path: { pos: [-8, 8, 62], look: [0, -27, 0], fov: 36, disk: 0.35, stars: 1, nebula: 0.8, orbit: 0.15 },
  contact: { pos: [0, 1, 21], look: [0, 0, 0], fov: 46, disk: 1.05, stars: 1, nebula: 0.8, orbit: 0 },
};

export function shotsFor(aspect: number): Record<ChapterId, Shot> {
  return aspect < 0.9 ? tall : wide;
}
