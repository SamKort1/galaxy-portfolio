"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import { skyFragment, skyVertex } from "./blackHoleShader";
import type { Quality } from "./quality";

/** Tilt of the accretion disk relative to the world. */
export const DISK_EULER = new THREE.Euler(0.1, 0, -0.2, "ZXY");

export function Sky({ quality, nebula }: { quality: Quality; nebula?: THREE.Texture | null }) {
  const material = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uProjInv: { value: new THREE.Matrix4() },
      uCamWorld: { value: new THREE.Matrix4() },
      uCamPos: { value: new THREE.Vector3() },
      uDiskRot: { value: new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(DISK_EULER)) },
      uTime: { value: 0 },
      uDiskGain: { value: 1 },
      uStarGain: { value: 1 },
      uNebulaGain: { value: 1 },
      uNebula: { value: null as THREE.Texture | null },
      uNebulaTex: { value: 0 },
    }),
    [],
  );

  useFrame((state) => {
    const m = material.current;
    if (!m) return;
    const u = m.uniforms;
    const camera = state.camera;
    u.uProjInv.value.copy(camera.projectionMatrixInverse);
    u.uCamWorld.value.copy(camera.matrixWorld);
    u.uCamPos.value.copy(camera.position);
    u.uTime.value = state.clock.elapsedTime;
    u.uDiskGain.value = sceneState.disk;
    u.uStarGain.value = sceneState.stars;
    u.uNebulaGain.value = sceneState.nebula;
    u.uNebula.value = nebula ?? null;
    u.uNebulaTex.value = nebula ? 1 : 0;
  });

  return (
    <>
      {/* Depth-only stand-in for the shadow, so nothing behind the hole shows through it. */}
      <mesh renderOrder={-999}>
        <sphereGeometry args={[2.45, 32, 32]} />
        <meshBasicMaterial colorWrite={false} />
      </mesh>
      <mesh frustumCulled={false} renderOrder={-1000}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={skyVertex}
        fragmentShader={skyFragment}
        uniforms={uniforms}
        defines={{ MARCH_STEPS: quality.marchSteps, FBM_OCTAVES: quality.fbmOctaves }}
        depthTest={false}
        depthWrite={false}
        />
      </mesh>
    </>
  );
}
