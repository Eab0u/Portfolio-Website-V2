"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { PlayId } from "@/lib/play";

const FILE: Record<PlayId, string> = {
  hub: "/models/arena-island.glb",
  football: "/models/arena-island.glb",
  racing: "/models/arena-island-slate.glb",
  volleyball: "/models/arena-island-sand.glb",
  market: "/models/arena-island-coral.glb",
};
const saveData = () => typeof navigator !== "undefined" && !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// Fetch one arena early (called on first pointer over its island), never on data saver connections.
export function warmArena(id: PlayId) {
  if (!saveData()) useGLTF.preload(FILE[id]);
}

// Warm the models once the page has settled, and not on data saver connections.
if (typeof window !== "undefined" && !saveData()) {
  window.addEventListener("load", () => setTimeout(() => { useGLTF.preload(FILE.hub); useGLTF.preload("/models/traveler.glb"); }, 5000), { once: true });
}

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
