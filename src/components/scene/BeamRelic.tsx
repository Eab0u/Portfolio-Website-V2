"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BASE_Y = -0.9;

useGLTF.preload("/models/relic.glb");

// The relic floats at the base of the light beam: spins 0.2 rad/s, bobs 0.06; static under reduced motion. No light of its own:
// the scene already has four point lights on high quality (pointer, hub hover, market, pitch), so its own emissive core does the glow.
export default function BeamRelic() {
  const reduced = useReducedMotion();
  const ref = useRef<Group>(null);
  const { scene } = useGLTF("/models/relic.glb");
  const copy = useMemo(() => scene.clone(true), [scene]);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g || reduced) return;
    g.rotation.y += dt * 0.2;
    g.position.y = BASE_Y + Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
  });
  return (
    <group ref={ref} position={[-5.2, BASE_Y, -3]} scale={0.35}>
      <primitive object={copy} raycast={() => null} />
    </group>
  );
}
