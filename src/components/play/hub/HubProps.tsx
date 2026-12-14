"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Object3D } from "three";
import { openPanel } from "@/lib/panelBus";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSpot } from "./useSpot";
import Tag from "./Tag";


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

// Settings: a control console with a lever that flips when used.
export function Lever({ x, z, ry }: { x: number; z: number; ry: number }) {
  const { scene } = useGLTF("/models/hub-console.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const [on, setOn] = useState(false);
  const arm = useRef<Object3D | null>(null);
  useEffect(() => {
    arm.current = model.getObjectByName("lever") ?? null;
  }, [model]);
  useSpot({ id: "settings", x, z, r: 1.5, label: "Pull the lever", onUse: () => { setOn((v) => !v); openPanel("settings"); } });
  useFrame((_, dt) => {
    if (arm.current) arm.current.rotation.z += ((on ? -0.7 : 0.1) - arm.current.rotation.z) * Math.min(1, dt * 10);
  });
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]} scale={1.1}>
      <primitive object={model} />
      <Tag y={2.7}>Settings</Tag>
    </group>
  );
}
