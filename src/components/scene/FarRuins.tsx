"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Two ruin arches far behind the islands (no pointer handlers, so not clickable, and not a stop). Fog tints them. Each drifts up and down 0.1 on a 9 s loop,
// on its own phase; both are still under reduced motion.
const ARCHES: { pos: [number, number, number]; phase: number; rotY: number }[] = [
  { pos: [-2.6, 1.9, -6], phase: 0, rotY: 0.5 },
  { pos: [4.9, 2.7, -6.5], phase: 3.1, rotY: -0.6 },
];

useGLTF.preload("/models/ruin-arch.glb");

function Arch({ pos, phase, rotY }: (typeof ARCHES)[number]) {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  const { scene } = useGLTF("/models/ruin-arch.glb");
  const copy = useMemo(() => scene.clone(true), [scene]);
  useFrame((state) => {
    if (ref.current && !reduced) ref.current.position.y = pos[1] + Math.sin((state.clock.elapsedTime * Math.PI * 2) / 9 + phase) * 0.1;
  });
  return (
    <group ref={ref} position={pos} scale={0.5} rotation={[0, rotY, 0]}>
      <primitive object={copy} />
    </group>
  );
}

export default function FarRuins() {
  return (
    <>
      {ARCHES.map((a) => (
        <Arch key={a.phase} {...a} />
      ))}
    </>
  );
}
