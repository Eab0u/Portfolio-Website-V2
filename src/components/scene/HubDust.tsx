"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const COUNT = 24;
const RISE = 2.2; // height of the loop, from the hub underside up past the rim
const BOTTOM = -3.2;
const dummy = new Object3D();
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 91.7 + k * 17.3) * 43758.5453;
  return x - Math.floor(x);
};
const SEEDS = Array.from({ length: COUNT }, (_, i) => ({ a: rnd(i, 1) * Math.PI * 2, r: 1 + rnd(i, 2) * 1.2, v: 0.08 + rnd(i, 3) * 0.1, o: rnd(i, 4) * RISE, s: 0.03 + rnd(i, 5) * 0.03 }));

// 24 sand shards drifting up around the hub island base. Not rendered under reduced motion.
export default function HubDust() {
  const ref = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    SEEDS.forEach((p, i) => {
      dummy.position.set(Math.cos(p.a) * p.r, BOTTOM + ((p.o + t * p.v) % RISE), Math.sin(p.a) * p.r * 0.7);
      dummy.rotation.set(t * p.v * 3 + i, t * p.v * 2, 0);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  if (reduced) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={PALETTE.sand} emissive={PALETTE.sand} emissiveIntensity={0.35} flatShading />
    </instancedMesh>
  );
}
