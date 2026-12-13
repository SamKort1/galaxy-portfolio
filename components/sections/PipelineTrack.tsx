"use client";

import { useEffect, useState } from "react";
import { pipelineStages } from "@/content/ai";
import { scrollState } from "@/lib/scroll";

/**
 * A pinned stretch of scroll. The 3D ticket travels the orbit behind this
 * panel while the copy steps through the same stages.
 */
export function PipelineTrack() {
  const [active, setActive] = useState(0);
  const count = pipelineStages.length;

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const tick = () => {
      const next = Math.round(scrollState.pipeline * (count - 1));
      if (next !== last) {
        last = next;
        setActive(next);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [count]);

  return (
    <div data-pipeline-track className="relative" style={{ height: `${count * 85}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-end pb-6 md:items-center md:pb-0">
        <div className="shell grid w-full md:grid-cols-12">
          <div className="pipeline-card md:col-span-6 lg:col-span-5 xl:col-span-4">
            <p className="eyebrow">
              One ticket
              <span className="mx-3 inline-block h-px w-8 bg-line align-middle" />
              start to finish
            </p>

            <div className="relative mt-7 min-h-[17rem] md:mt-9 md:min-h-[18.5rem]">
              {pipelineStages.map((stage, i) => (
                <article
                  key={stage.id}
                  className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: `translateY(${i === active ? 0 : i < active ? -18 : 18}px)`,
                    pointerEvents: i === active ? "auto" : "none",
                  }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ember">
                    {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {stage.label}
                  </p>
                  <h3 className="mt-4 text-[clamp(1.75rem,2.8vw,2.75rem)] font-medium leading-[1.02] tracking-[-0.03em]">
                    {stage.title}
                  </h3>
                  <p className="prose-dim mt-5">{stage.text}</p>
                  <p className="tag mt-6">{stage.detail}</p>
                </article>
              ))}
            </div>

            <ol className="mt-6 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }} aria-label="Pipeline stages">
              {pipelineStages.map((stage, i) => (
                <li key={stage.id}>
                  <span
                    className="block h-px w-full transition-colors duration-500"
                    style={{ background: i <= active ? "var(--color-ember)" : "var(--color-line)" }}
                  />
                  <span
                    className="mt-2 block font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors duration-500"
                    style={{ color: i === active ? "var(--color-bone)" : "var(--color-smoke)" }}
                  >
                    {stage.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
