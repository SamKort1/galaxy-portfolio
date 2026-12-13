"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import { CHAPTERS, scrollState } from "@/lib/scroll";
import { shotsFor, type Shot } from "./shots";

const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const targetPos = new THREE.Vector3();
const targetLook = new THREE.Vector3();
const right = new THREE.Vector3();
const up = new THREE.Vector3();

/**
 * Drives the camera from scroll: blends the two shots around the current
 * chapter, adds a little pointer parallax, and eases everything so fast
 * scrolling never snaps the frame.
 */
export function Rig({ reducedMotion }: { reducedMotion: boolean }) {
  const look = useRef(new THREE.Vector3(0, -2.6, 0));
  const intro = useRef(reducedMotion ? 1 : 0);
  const started = useRef(false);

  useFrame((state, delta) => {
    const camera = state.camera as THREE.PerspectiveCamera;
    const dt = Math.min(delta, 0.05);
    const shots = shotsFor(state.size.width / state.size.height);

    const c = THREE.MathUtils.clamp(scrollState.chapter, 0, CHAPTERS.length - 1);
    const i = Math.min(Math.floor(c), CHAPTERS.length - 2);
    const t = ease(THREE.MathUtils.clamp(c - i, 0, 1));
    const a: Shot = shots[CHAPTERS[i]];
    const b: Shot = shots[CHAPTERS[i + 1]];

    intro.current = Math.min(1, intro.current + dt / 3.2);
    const k = 1 - Math.pow(1 - intro.current, 3);

    targetPos.set(mix(a.pos[0], b.pos[0], t), mix(a.pos[1], b.pos[1], t), mix(a.pos[2], b.pos[2], t));
    targetLook.set(mix(a.look[0], b.look[0], t), mix(a.look[1], b.look[1], t), mix(a.look[2], b.look[2], t));
    targetPos.multiplyScalar(1 + (1 - k) * 0.55);

    if (!reducedMotion) {
      right.setFromMatrixColumn(camera.matrixWorld, 0);
      up.setFromMatrixColumn(camera.matrixWorld, 1);
      targetPos.addScaledVector(right, scrollState.pointerX * 0.9);
      targetPos.addScaledVector(up, scrollState.pointerY * 0.55);
    }

    if (!started.current) {
      camera.position.copy(targetPos);
      look.current.copy(targetLook);
      started.current = true;
    }

    const damp = 1 - Math.exp(-dt * 3.4);
    camera.position.lerp(targetPos, damp);
    look.current.lerp(targetLook, damp);
    camera.lookAt(look.current);

    const fov = mix(a.fov, b.fov, t);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = mix(camera.fov, fov, damp);
      camera.updateProjectionMatrix();
    }

    sceneState.disk = mix(a.disk, b.disk, t) * k;
    sceneState.stars = mix(a.stars, b.stars, t) * (0.35 + 0.65 * k);
    sceneState.nebula = mix(a.nebula, b.nebula, t) * k;
    sceneState.orbit = mix(a.orbit, b.orbit, t) * k;
  });

  return null;
}
