"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

// The pit garage, just outside the tire fence beside the start line, open front turned toward the track.
// The model is 2.68 tall; 0.45 puts it at about three car heights.
export default function PitGarage() {
  const { scene } = useGLTF("/models/pit-garage.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} position={[1.5, 0, 4.1]} rotation={[0, Math.PI, 0]} scale={0.45} />;
}
