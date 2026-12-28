"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";
import { car } from "@/lib/drive";
import { PALETTE } from "@/lib/palette";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const COUNT = 24;
const FAST = 5.25; // 70 percent of the 7.5 top speed (boost is above it)
const SPAN = 9; // length of the loop the streaks slide through around the car
const dummy = new Object3D();
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 71.9 + k * 13.7) * 43758.5453;
  return x - Math.floor(x);
};
const SEEDS = Array.from({ length: COUNT }, (_, i) => ({
  u: rnd(i, 1) * SPAN,
  side: (rnd(i, 2) < 0.5 ? -1 : 1) * (0.9 + rnd(i, 3) * 1.8),
  y: 0.25 + rnd(i, 4) * 1.1,
  len: 0.8 + rnd(i, 5) * 0.8,
}));

// 24 thin ice streaks slide back past the car while it is above 70 percent of top speed. Not rendered under reduced motion.
export default function SpeedLines() {
  const ref = useRef<InstancedMesh>(null);
  const travelled = useRef(0);
  const reduced = useReducedMotion();
  useFrame((_, dt) => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.visible = car.speed > FAST;
    if (!mesh.visible) return;
    travelled.current += car.speed * Math.min(dt, 0.05);
    const fx = Math.sin(car.heading);
    const fz = Math.cos(car.heading);
    for (let i = 0; i < COUNT; i++) {
      const p = SEEDS[i];
      const u = ((((p.u - travelled.current) % SPAN) + SPAN) % SPAN) - SPAN / 2; // wrapped by modulo, ahead to behind
      dummy.position.set(car.x + fx * u - fz * p.side, p.y, car.z + fz * u + fx * p.side);
      dummy.rotation.set(0, car.heading, 0);
      dummy.scale.set(0.025, 0.012, p.len);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  if (reduced) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, COUNT]} frustumCulled={false} visible={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={PALETTE.ice} transparent opacity={0.55} toneMapped={false} depthWrite={false} />
    </instancedMesh>
  );
}
