"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group, Object3D } from "three";
import { PALETTE } from "@/lib/palette";
import { openPanel } from "@/lib/panelBus";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSpot } from "./useSpot";
import Tag from "./Tag";

const M = ({ c, e = 0 }: { c: string; e?: number }) => <meshStandardMaterial color={c} emissive={c} emissiveIntensity={e} flatShading />;

// Projects: a stack of crates and a barrel with a glowing pad in front. Step on the pad to open the window.
export function Crates({ x, z }: { x: number; z: number }) {
  const { scene } = useGLTF("/models/hub-crates.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const pad = useRef<Object3D | null>(null);
  const baseY = useRef(0);
  useEffect(() => {
    pad.current = model.getObjectByName("pad") ?? null;
    baseY.current = pad.current?.position.y ?? 0;
  }, [model]);
  useSpot({ id: "projects", x, z: z + 0.9, r: 0.8, auto: true, label: "Projects", onUse: () => openPanel("projects") });
  const reduced = useReducedMotion();
  useFrame((s) => {
    if (!reduced && pad.current) pad.current.position.y = baseY.current + 0.02 + Math.sin(s.clock.elapsedTime * 2) * 0.015;
  });
  return (
    <group position={[x, 0, z]} scale={1.1}>
      <primitive object={model} />
      <Tag y={2.4}>Projects</Tag>
    </group>
  );
}

// Settings: a control box with a lever that flips when used.
export function Lever({ x, z, ry }: { x: number; z: number; ry: number }) {
  const [on, setOn] = useState(false);
  const arm = useRef<Group>(null);
  useSpot({ id: "settings", x, z, r: 1.5, label: "Pull the lever", onUse: () => { setOn((v) => !v); openPanel("settings"); } });
  useFrame((_, dt) => {
    if (arm.current) arm.current.rotation.z += ((on ? -0.8 : 0.8) - arm.current.rotation.z) * Math.min(1, dt * 10);
  });
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.0, 0.9, 0.5]} />
        <M c={PALETTE.violet} />
      </mesh>
      <mesh position={[0, 0.7, 0.28]}>
        <boxGeometry args={[0.6, 0.22, 0.05]} />
        <M c={PALETTE.ice} e={0.7} />
      </mesh>
      <group ref={arm} position={[0, 0.95, 0]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.6, 5]} />
          <M c={PALETTE.offWhite} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <icosahedronGeometry args={[0.1, 0]} />
          <M c={PALETTE.coral} e={0.5} />
        </mesh>
      </group>
      <Tag y={1.9}>Settings</Tag>
    </group>
  );
}
