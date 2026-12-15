"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { BASE_SCALE } from "@/lib/arenaXf";

// The island you see from the map is the very same model you walk on, just small: same file, same shape, so the dive has nothing to swap.
// `scale` is in the satellite group's space and equals the arena scale at the start of the dive.
export default function ArenaBody({ file, scale = BASE_SCALE, rotation = [0, 0, 0] }: { file: string; scale?: number; rotation?: [number, number, number] }) {
  const { scene } = useGLTF(file);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} scale={scale} rotation={rotation} />;
}
