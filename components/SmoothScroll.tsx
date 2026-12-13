"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { CHAPTERS, scrollState } from "@/lib/scroll";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Owns scrolling for the page: smooths it with Lenis and publishes where the
 * reader is (chapter, pipeline progress, pointer) for the 3D scene to read.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduced ? null : new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });

    let tops: number[] = [];
    let track: { top: number; height: number } | null = null;

    const measure = () => {
      const y = window.scrollY;
      tops = CHAPTERS.map((id) => {
        const el = document.querySelector<HTMLElement>(`[data-chapter="${id}"]`);
        return el ? el.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY;
      });
      const el = document.querySelector<HTMLElement>("[data-pipeline-track]");
      track = el ? { top: el.getBoundingClientRect().top + y, height: el.offsetHeight } : null;
      update();
    };

    const update = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      let chapter = 0;
      for (let i = 1; i < tops.length; i++) chapter += clamp01((y + vh - tops[i]) / vh);
      scrollState.chapter = chapter;
      scrollState.pipeline = track ? clamp01((y - track.top) / Math.max(1, track.height - vh)) : 0;
      const max = document.documentElement.scrollHeight - vh;
      scrollState.progress = max > 0 ? clamp01(y / max) : 0;
      document.documentElement.style.setProperty("--progress", scrollState.progress.toFixed(4));
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      scrollState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onPointer);
      lenis?.destroy();
    };
  }, []);

  return null;
}
