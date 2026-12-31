"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { Mesh, MeshStandardMaterial } from "three";
import { car } from "@/lib/drive";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { B } from "./track";

const LIT = 0.8;
const DIM = 0.08;
const STEP = 0.3; // seconds between lamps

// The start light gantry arches over the start line, spanning the track. When the car first moves the five
// lamps light one by one, 0.3 s apart. Under reduced motion they stay lit. Model is 2.96 wide; 0.45 spans the band.
export default function LightGantry() {
  const { scene } = useGLTF("/models/light-gantry.glb");
  const reduced = useReducedMotion();
  const t = useRef(-1); // -1 until the car moves
  const model = useMemo(() => scene.clone(true), [scene]);
  const mats = useMemo(() => {
    return [0, 1, 2, 3, 4].map((i) => {
      const mesh = model.getObjectByName(`Lamp${i}`) as Mesh;
      mesh.material = (mesh.material as MeshStandardMaterial).clone();
      return mesh.material as MeshStandardMaterial;
    });
  }, [model]);
  useEffect(() => {
    mats.forEach((m) => (m.emissiveIntensity = reduced ? LIT : DIM));
    t.current = -1;
    return () => mats.forEach((m) => m.dispose());
  }, [mats, reduced]);
  useFrame((_, dt) => {
    if (reduced) return;
    if (t.current < 0 && Math.abs(car.speed) > 0.05) t.current = 0;
    if (t.current < 0 || t.current > STEP * 5) return;
    t.current += dt;
    mats.forEach((m, i) => (m.emissiveIntensity = t.current > i * STEP ? LIT : DIM));
  });
  return <primitive object={model} position={[0, 0, B]} rotation={[0, Math.PI / 2, 0]} scale={0.45} />;
}
