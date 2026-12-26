"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { PALETTE } from "@/lib/palette";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BASE_Y = 0.38; // above the plateau of a ring island, in island space

// One faceted octahedron hovering over the upper right ring island: slow spin, 0.1 unit bob. Still under reduced motion.
export default function FloatingRelic() {
  const ref = useRef<Mesh>(null);
  const reduced = useReducedMotion();
  useFrame((state) => {
    if (!ref.current || reduced) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.5;
    ref.current.position.y = BASE_Y + Math.sin(t * 0.8) * 0.1;
  });
  return (
    <mesh ref={ref} position={[0, BASE_Y, 0]} scale={[0.1, 0.16, 0.1]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={PALETTE.violet} emissive={PALETTE.mint} emissiveIntensity={0.3} flatShading />
    </mesh>
  );
}
