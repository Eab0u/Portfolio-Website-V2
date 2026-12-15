"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

useGLTF.preload("/models/pine.glb");

// x, z in island-local space and a scale: a little grove, tall one in the middle.
const PINES: [number, number, number][] = [
  [0, 0, 0.13],
  [0.95, 0.35, 0.09],
  [-0.9, 0.5, 0.1],
  [0.4, -0.95, 0.085],
  [-0.55, -0.75, 0.075],
];

// The Christmas islet: all the pines live together on one small island instead of being dotted around the hub.
export default function ChristmasPines() {
  const { scene } = useGLTF("/models/pine.glb");
  const clones = useMemo(() => PINES.map(() => scene.clone(true)), [scene]);
  return (
    <>
      {clones.map((c, i) => (
        <primitive key={i} object={c} position={[PINES[i][0], 0.12, PINES[i][1]]} scale={PINES[i][2]} rotation={[0, i * 2.1, 0]} />
      ))}
    </>
  );
}
