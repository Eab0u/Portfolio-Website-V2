"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSettings } from "@/context/SettingsContext";
import { PALETTE } from "@/lib/palette";
import { useTintedIsland } from "@/hooks/useTintedIsland";
import Stall from "./Stall";
import LanternString from "./LanternString";
import Steam from "./Steam";
import Plates from "./Plates";
import MarketLampPosts from "./MarketLampPosts";
import { STALLS, STALL_SCALE } from "@/lib/stalls";

const BASE: [number, number, number] = [5.3, 1.2, -1];
const SHIFT = 0.05; // units the island drifts against pointer x

// The coral island for the night market block, upper right, clear of the ring and the sun.
// Two stalls share its bob. A small coral point light (skipped on low quality) makes the counters glow. Bobs on its own phase and drifts slightly against the pointer; both are still when reduced motion is on.
export default function MarketIsland() {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  const { quality } = useSettings();
  const { scene } = useGLTF("/models/island.glb");
  const copy = useTintedIsland(scene, PALETTE.coral);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.position.y = BASE[1] + (reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.48 + 5.2) * 0.1);
    if (reduced) {
      ref.current.position.x = BASE[0];
      return;
    }
    // Drift a little against the pointer, eased, like the mountains.
    ref.current.position.x += (BASE[0] - state.pointer.x * SHIFT - ref.current.position.x) * (1 - Math.exp(-delta * 2));
  });
  return (
    <group ref={ref} position={BASE}>
      <primitive object={copy} scale={0.3} rotation={[0, 2.1, 0.04]} />
      {STALLS.map(({ position, rotY }) => (
        <Stall key={rotY} position={[...position]} rotation={[0, rotY, 0]} scale={STALL_SCALE} />
      ))}
      <Plates />
      <MarketLampPosts />
      {quality !== "low" && <pointLight position={[0, 0.5, 0.1]} color={PALETTE.coral} intensity={3} distance={2.5} />}
      <LanternString />
      <Steam />
    </group>
  );
}
