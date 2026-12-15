"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ArenaBody from "./scene/ArenaBody";
import Volleyball from "./Volleyball";


useGLTF.preload("/models/palm.glb");
useGLTF.preload("/models/volleyball-net.glb");

const BASE: [number, number, number] = [3.9, -1.5, 0.4];

// The sand island for the volleyball district, front right of the hub, with a palm, a net and a referee chair on its deck (shares the bob). Bobs on its own phase, still when reduced motion is on.
export default function VolleyballIsland() {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  const palm = useGLTF("/models/palm.glb").scene;
  const palmCopy = useMemo(() => palm.clone(true), [palm]);
  const net = useGLTF("/models/volleyball-net.glb").scene;
  const netCopy = useMemo(() => net.clone(true), [net]);
  const chair = useGLTF("/models/referee-chair.glb").scene;
  const chairCopy = useMemo(() => chair.clone(true), [chair]);
  useFrame((state) => {
    if (ref.current) ref.current.position.y = BASE[1] + (reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.55 + 2.4) * 0.1);
  });
  return (
    <group ref={ref} position={BASE}>
      <ArenaBody file="/models/arena-island-sand.glb" />
      <group position={[0, -0.07, 0]}>
      <primitive object={palmCopy} scale={0.2} position={[0, 0.07, 0]} />
      <primitive object={netCopy} scale={0.11} position={[0.06, 0.07, 0.24]} rotation={[0, -0.35, 0]} />
      <primitive object={chairCopy} scale={0.1} position={[0.3, 0.07, 0.18]} rotation={[0, -2.6, 0]} />
      <Volleyball position={[-0.45, 0.36, 0.16]} />
      </group>
    </group>
  );
}
