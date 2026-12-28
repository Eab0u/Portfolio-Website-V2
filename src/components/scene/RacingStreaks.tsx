"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const COUNT = 10;
const CENTER: [number, number, number] = [-3.9, -1.4, 0.4]; // the racing island, a little above its top
const dummy = new Object3D();
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 53.3 + k * 29.1) * 43758.5453;
  return x - Math.floor(x);
};
const SEEDS = Array.from({ length: COUNT }, (_, i) => ({ a: (i / COUNT) * Math.PI * 2, rx: 0.6 + rnd(i, 1) * 0.25, y: rnd(i, 2) * 0.2, v: 0.5 + rnd(i, 3) * 0.4, len: 0.28 + rnd(i, 4) * 0.2 }));

function place(mesh: InstancedMesh, t: number) {
  SEEDS.forEach((p, i) => {
    const a = (p.a + t * p.v) % (Math.PI * 2); // wrapped by modulo, so it loops without growing
    dummy.position.set(Math.cos(a) * p.rx, p.y, Math.sin(a) * p.rx * 0.7);
    dummy.rotation.set(0, -Math.atan2(Math.cos(a) * 0.7, -Math.sin(a)), 0);
    dummy.scale.set(p.len, 0.012, 0.03);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

// 10 thin ice streaks circling the racing island, a speed cue at the hero view. Frozen in place under reduced motion.
export default function RacingStreaks() {
  const ref = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (ref.current) place(ref.current, 0);
  }, []);
  useFrame((state) => {
    if (ref.current && !reduced) place(ref.current, state.clock.elapsedTime);
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, COUNT]} position={CENTER} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={PALETTE.ice} transparent opacity={0.6} toneMapped={false} depthWrite={false} />
    </instancedMesh>
  );
}
