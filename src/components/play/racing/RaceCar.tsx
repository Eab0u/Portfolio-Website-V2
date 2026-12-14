"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { car } from "@/lib/drive";

// The race car model, following the shared car state. The model's nose points along +x, so it is turned a quarter to face +z.
export default function RaceCar() {
  const { scene } = useGLTF("/models/race-car.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const g = useRef<Group>(null);
  useFrame((_, dt) => {
    const o = g.current;
    if (!o) return;
    o.position.set(car.x, 0.28, car.z);
    o.rotation.y = car.heading - Math.PI / 2;
    o.rotation.z += (-Math.sin(car.speed * 0.02) - o.rotation.z) * Math.min(1, dt * 6);
  });
  return (
    <group ref={g}>
      <primitive object={model} scale={0.42} />
    </group>
  );
}
