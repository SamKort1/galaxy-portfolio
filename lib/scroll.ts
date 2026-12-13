/**
 * Shared scroll state. Written by the DOM (SmoothScroll), read by the 3D scene
 * every frame. Deliberately a plain mutable object: nothing here should ever
 * trigger a React render.
 */
export const scrollState = {
  /** Fractional chapter index: 0 = hero centred, 1 = second chapter centred, … */
  chapter: 0,
  /** 0 → 1 through the pinned "ticket to PR" track in the "How I work" chapter. */
  pipeline: 0,
  /** Whole-page progress, 0 → 1. */
  progress: 0,
  /** Scroll velocity in px/frame, smoothed by Lenis. */
  velocity: 0,
  /** Pointer in normalised device coords (-1 … 1). */
  pointerX: 0,
  pointerY: 0,
};

export type ChapterId = "hero" | "about" | "work" | "ai" | "path" | "contact";

export const CHAPTERS: ChapterId[] = ["hero", "about", "work", "ai", "path", "contact"];
