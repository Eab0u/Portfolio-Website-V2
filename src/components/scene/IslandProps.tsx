"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

export type Prop = { file: string; x: number; z: number; s: number; ry?: number };

// Decor groups for the small satellite islands, in island-local space (the island top sits near y 0.12).
export const GROVES: Record<string, Prop[]> = {
  pines: [
    { file: "/models/pine.glb", x: 0, z: 0, s: 0.13 },
    { file: "/models/pine.glb", x: 0.95, z: 0.35, s: 0.09, ry: 2.1 },
    { file: "/models/pine.glb", x: -0.9, z: 0.5, s: 0.1, ry: 4.2 },
    { file: "/models/pine.glb", x: 0.4, z: -0.95, s: 0.085, ry: 1 },
    { file: "/models/pine.glb", x: -0.55, z: -0.75, s: 0.075, ry: 3 },
  ],
  beach: [
    { file: "/models/palm.glb", x: 0, z: 0, s: 0.2 },
    { file: "/models/referee-chair.glb", x: 0.8, z: 0.5, s: 0.22, ry: -1.2 },
  ],
  stall: [
    { file: "/models/hub-crates.glb", x: 0, z: 0, s: 0.45 },
    { file: "/models/hub-lamp.glb", x: -0.8, z: 0.4, s: 0.4 },
  ],
  crystals: [{ file: "/models/crystals.glb", x: 0, z: 0, s: 0.35 }],
};

["/models/pine.glb", "/models/palm.glb", "/models/crystals.glb"].forEach((f) => useGLTF.preload(f));

function One({ p }: { p: Prop }) {
  const { scene } = useGLTF(p.file);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} position={[p.x, 0.12, p.z]} scale={p.s} rotation={[0, p.ry ?? 0, 0]} />;
}

// A little scene on one satellite island, so the far islands have something going on.
export default function IslandProps({ kind }: { kind: string }) {
  return (
    <>
      {(GROVES[kind] ?? []).map((p, i) => (
        <One key={i} p={p} />
      ))}
    </>
  );
}
