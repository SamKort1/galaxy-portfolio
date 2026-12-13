"use client";

import dynamic from "next/dynamic";
import { pipelineStages } from "@/content/ai";
import { orbitLabelEls } from "@/lib/orbitLabels";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

/** Fixed, full-viewport stage that every chapter scrolls over. */
export function SceneMount() {
  return (
    <div className="scene" aria-hidden="true">
      <SceneCanvas />
      {pipelineStages.map((stage, i) => (
        <div
          key={stage.id}
          ref={(el) => {
            orbitLabelEls[i] = el;
          }}
          className="orbit-label"
          style={{ opacity: 0 }}
        >
          <span>{String(i + 1).padStart(2, "0")}</span>
          {stage.label}
        </div>
      ))}
    </div>
  );
}
