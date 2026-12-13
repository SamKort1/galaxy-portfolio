"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { orbitLabelEls } from "@/lib/orbitLabels";
import { sceneState } from "@/lib/sceneState";
import { scrollState } from "@/lib/scroll";
import { DISK_EULER } from "./Sky";

const RADIUS = 13.5;
const FRONT = Math.PI / 2;
const EMBER = new THREE.Color(3.4, 1.55, 0.5);
const IDLE = new THREE.Color(0.5, 0.47, 0.43);
const projected = new THREE.Vector3();

const trailVertex = /* glsl */ `
  varying float vAngle;
  void main() {
    vAngle = mod(atan(-position.y, position.x) + 6.28318530718, 6.28318530718);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const trailFragment = /* glsl */ `
  uniform float uHead;
  uniform float uOpacity;
  varying float vAngle;
  void main() {
    float lit = step(vAngle, uHead);
    float fade = 0.12 + 0.88 * smoothstep(uHead - 2.4, uHead, vAngle);
    gl_FragColor = vec4(vec3(2.6, 1.15, 0.38) * lit * fade * uOpacity, 1.0);
  }
`;

function circle(radius: number, segments = 160): [number, number, number][] {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const a = (i / segments) * Math.PI * 2;
    return [Math.cos(a) * radius, 0, Math.sin(a) * radius];
  });
}

type Moon = { radius: number; phase: number; speed: number; size: number };

/**
 * The delivery pipeline as an orbit: one station per stage, and a "ticket"
 * that travels the ring as the reader scrolls. The ring turns like a
 * turntable so the active stage always arrives at the front of the frame.
 */
export function OrbitSystem({ stages }: { stages: { id: string; label: string }[] }) {
  const root = useRef<THREE.Group>(null);
  const carousel = useRef<THREE.Group>(null);
  const moonsRef = useRef<THREE.Group>(null);
  const head = useRef<THREE.Mesh>(null);
  const trail = useRef<THREE.ShaderMaterial>(null);
  const stationRefs = useRef<(THREE.Mesh | null)[]>([]);
  const spin = useRef(-FRONT);

  const n = stages.length;
  const step = (Math.PI * 2) / n;

  const ring = useMemo(() => circle(RADIUS), []);
  const outerA = useMemo(() => circle(17), []);
  const outerB = useMemo(() => circle(20.5), []);
  const moons = useMemo<Moon[]>(
    () => [
      { radius: 17, phase: 0.4, speed: 0.05, size: 0.16 },
      { radius: 17, phase: 2.1, speed: 0.05, size: 0.11 },
      { radius: 17, phase: 3.9, speed: 0.05, size: 0.13 },
      { radius: 17, phase: 5.2, speed: 0.05, size: 0.09 },
      { radius: 20.5, phase: 1.0, speed: -0.032, size: 0.12 },
      { radius: 20.5, phase: 2.7, speed: -0.032, size: 0.17 },
      { radius: 20.5, phase: 4.4, speed: -0.032, size: 0.1 },
      { radius: 20.5, phase: 5.6, speed: -0.032, size: 0.13 },
    ],
    [],
  );
  const trailUniforms = useMemo(() => ({ uHead: { value: 0 }, uOpacity: { value: 0 } }), []);

  useFrame((state, delta) => {
    const vis = sceneState.orbit;
    const group = root.current;
    if (!group) return;
    group.visible = vis > 0.01;

    const s = scrollState.pipeline * (n - 1);
    const labelVis = Math.max(0, (vis - 0.5) * 2);
    for (let i = 0; i < n; i++) {
      const activity = 1 - Math.min(1, Math.abs(s - i));
      const mesh = stationRefs.current[i];
      if (mesh) {
        mesh.scale.setScalar(1 + activity * 1.1);
        (mesh.material as THREE.MeshBasicMaterial).color.lerpColors(IDLE, EMBER, activity);
        mesh.rotation.y += delta * (0.3 + activity);
        mesh.rotation.x += delta * 0.2;
      }
      const label = orbitLabelEls[i];
      if (!label) continue;
      if (labelVis <= 0 || !mesh) {
        label.style.opacity = "0";
        continue;
      }
      mesh.getWorldPosition(projected).project(state.camera);
      const x = (projected.x * 0.5 + 0.5) * state.size.width;
      const y = (-projected.y * 0.5 + 0.5) * state.size.height;
      label.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - 26).toFixed(1)}px, 0) translate(-50%, -100%)`;
      label.style.opacity = projected.z < 1 ? String(labelVis * (0.28 + 0.72 * activity)) : "0";
    }
    if (!group.visible) return;

    group.scale.setScalar(0.82 + 0.18 * vis);

    const target = s * step - FRONT;
    spin.current += (target - spin.current) * (1 - Math.exp(-delta * 4.5));
    if (carousel.current) carousel.current.rotation.y = spin.current;

    const angle = s * step;
    if (head.current) {
      head.current.position.set(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.12;
      head.current.scale.setScalar(pulse);
    }
    if (trail.current) {
      trail.current.uniforms.uHead.value = angle + 0.001;
      trail.current.uniforms.uOpacity.value = vis;
    }

    if (moonsRef.current) {
      const t = state.clock.elapsedTime;
      moonsRef.current.children.forEach((child, i) => {
        const m = moons[i];
        const a = m.phase + t * m.speed;
        child.position.set(Math.cos(a) * m.radius, 0, Math.sin(a) * m.radius);
      });
    }
  });

  return (
    <group ref={root} rotation={DISK_EULER} visible={false}>
      <Line points={outerA} color="#8d877f" lineWidth={1} transparent opacity={0.16} />
      <Line points={outerB} color="#8d877f" lineWidth={1} transparent opacity={0.1} />
      <group ref={moonsRef}>
        {moons.map((m, i) => (
          <mesh key={i}>
            <sphereGeometry args={[m.size, 12, 12]} />
            <meshBasicMaterial color="#b9b2a8" toneMapped={false} />
          </mesh>
        ))}
      </group>

      <group ref={carousel}>
        <Line points={ring} color="#cfc8bd" lineWidth={1} transparent opacity={0.3} />

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[RADIUS - 0.045, RADIUS + 0.045, 256, 1]} />
          <shaderMaterial
            ref={trail}
            vertexShader={trailVertex}
            fragmentShader={trailFragment}
            uniforms={trailUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh ref={head}>
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshBasicMaterial color={[6, 3.2, 1.3]} toneMapped={false} />
        </mesh>

        {stages.map((stage, i) => {
          const a = i * step;
          const x = Math.cos(a) * RADIUS;
          const z = Math.sin(a) * RADIUS;
          return (
            <group key={stage.id} position={[x, 0, z]}>
              <mesh
                ref={(el) => {
                  stationRefs.current[i] = el;
                }}
              >
                <octahedronGeometry args={[0.3, 0]} />
                <meshBasicMaterial color={IDLE} toneMapped={false} wireframe />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}
