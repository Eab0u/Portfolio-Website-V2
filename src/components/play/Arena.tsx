"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { PlayId } from "@/lib/play";
import { warmAllLater } from "@/lib/arenaAssets";

const FILE: Record<PlayId, string> = {
  hub: "/models/arena-island.glb",
  football: "/models/arena-island.glb",
  racing: "/models/arena-island-slate.glb",
  volleyball: "/models/arena-island-sand.glb",
  market: "/models/arena-island-coral.glb",
};
warmAllLater();

// A level, floating island to walk on (walkable top at y 0 out to radius 6.5), built by the model pipeline.
export default function Arena({ id, children }: { id: PlayId; children?: React.ReactNode }) {
  const { scene } = useGLTF(FILE[id]);
  const model = useMemo(() => scene.clone(true), [scene]);
  return (
    <group>
      <primitive object={model} />
      {children}
    </group>
  );
}
