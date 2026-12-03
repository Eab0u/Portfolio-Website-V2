"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BASE: [number, number, number] = [-3.9, -1.5, 0.4];

// The racing district island (oval track baked into a flat top), front left of the hub. Bobs on its own phase, still when reduced motion is on.
export default function RacingIsland() {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  const { scene } = useGLTF("/models/racing-island.glb");
  useFrame((state) => {
    if (ref.current) ref.current.position.y = BASE[1] + (reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.5 + 4.1) * 0.1);
  });
  return (
    <group ref={ref} position={BASE}>
      <primitive object={scene} scale={0.2} rotation={[0, 1.2, -0.06]} />
    </group>
  );
}
