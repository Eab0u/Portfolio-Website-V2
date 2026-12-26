"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

useGLTF.preload("/models/cine-camera.glb");

// Island local space: front edge of the hub top, turned to face the crystal at the center. The model is about 1.5 tall.
const POS: [number, number, number] = [-0.05, 0.12, 0.8];
const FACE = Math.atan2(-POS[0], -POS[2]);
const SCALE = 0.22;
const PAN = (15 * Math.PI) / 180; // full sweep, so 7.5 degrees each side
const PERIOD = 8; // seconds for one back and forth

// A small cine camera on the hub island's front edge, slowly panning across the crystal. It is a child of the island group,
// so it shares the bob. Static under reduced motion.
export default function HubCineCamera() {
  const { scene } = useGLTF("/models/cine-camera.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const pan = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame((state) => {
    if (pan.current) pan.current.rotation.y = reduced ? 0 : Math.sin((state.clock.elapsedTime / PERIOD) * Math.PI * 2) * (PAN / 2);
  });
  return (
    <group position={POS} rotation={[0, FACE, 0]} scale={SCALE}>
      <group ref={pan}>
        <primitive object={model} />
      </group>
    </group>
  );
}
