"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, DoubleSide, type MeshBasicMaterial } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

// A 6-sided mint cone from the crystal island down toward the hub.
// Opacity breathes 0.08 to 0.16; fixed at 0.12 under reduced motion.
export default function CrystalBeam() {
  const mat = useRef<MeshBasicMaterial>(null);
  const reduced = useReducedMotion();
  useFrame((state) => {
    if (mat.current) mat.current.opacity = reduced ? 0.12 : 0.12 + Math.sin(state.clock.elapsedTime * 0.9) * 0.04;
  });
  return (
    <mesh position={[0, -0.7, 0]} raycast={() => null}>
      <cylinderGeometry args={[0.12, 0.55, 1.4, 6, 1, true]} />
      <meshBasicMaterial ref={mat} color={PALETTE.mint} transparent opacity={0.12} blending={AdditiveBlending} depthWrite={false} side={DoubleSide} />
    </mesh>
  );
}
