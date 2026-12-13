"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { pipelineStages } from "@/content/ai";
import { Dust } from "./Dust";
import { OrbitSystem } from "./OrbitSystem";
import { detectQuality, hasWebGL } from "./quality";
import { Rig } from "./Rig";
import { Sky } from "./Sky";

const ABERRATION = new THREE.Vector2(0.0006, 0.0006);
/** Optional equirect backdrop that the black hole lenses. `null` = procedural. */
const NEBULA_URL: string | null = null;

function useNebula() {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    if (!NEBULA_URL) return;
    let disposed = false;
    let loaded: THREE.Texture | null = null;
    new THREE.TextureLoader().load(
      NEBULA_URL,
      (t) => {
        if (disposed) return t.dispose();
        t.wrapS = THREE.MirroredRepeatWrapping;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        loaded = t;
        setTexture(t);
      },
      undefined,
      () => {
        /* optional asset: the procedural nebula stands in */
      },
    );
    return () => {
      disposed = true;
      loaded?.dispose();
    };
  }, []);
  return texture;
}

/**
 * Compiles the scene's shaders before the first frame is drawn. The sky
 * shader is a long ray-march; compiled synchronously it would freeze the page
 * for a moment on load, so the render loop stays off until this resolves.
 */
function Warmup({ onCompiled }: { onCompiled: () => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    let alive = true;
    const done = () => {
      if (alive) onCompiled();
    };
    gl.compileAsync(scene, camera).then(done, done);
    return () => {
      alive = false;
    };
  }, [gl, scene, camera, onCompiled]);
  return null;
}

/** Flags the first rendered frame, so the canvas can fade in over the page. */
function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return null;
}

export default function SceneCanvas() {
  const [quality] = useState(detectQuality);
  const [supported] = useState(hasWebGL);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio, quality.dprMax));
  const nebula = useNebula();
  const [compiled, setCompiled] = useState(false);
  const [ready, setReady] = useState(false);
  const onCompiled = useCallback(() => setCompiled(true), []);
  const onReady = useCallback(() => setReady(true), []);

  if (!supported) return null;

  return (
    <Canvas
      frameloop={compiled ? "always" : "never"}
      dpr={dpr}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 32, near: 0.1, far: 400, position: [0, 4, 48] }}
      onCreated={({ gl }) => gl.setClearColor("#030304")}
      style={{ opacity: ready ? 1 : 0, transition: "opacity 1.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      <Warmup onCompiled={onCompiled} />
      <FirstFrame onReady={onReady} />
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(quality.dprMax, d + 0.25))}
        flipflops={3}
      />
      <Rig reducedMotion={reducedMotion} />
      <Sky quality={quality} nebula={nebula} />
      <Dust count={quality.dust} />
      <OrbitSystem stages={pipelineStages} />
      <EffectComposer multisampling={0} frameBufferType={THREE.HalfFloatType}>
        <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.62} luminanceSmoothing={0.28} radius={0.78} />
        <ChromaticAberration offset={ABERRATION} radialModulation modulationOffset={0.28} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        <Noise premultiply opacity={0.55} />
        <Vignette offset={0.22} darkness={0.72} />
      </EffectComposer>
    </Canvas>
  );
}
