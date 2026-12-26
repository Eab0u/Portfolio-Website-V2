"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const COUNT = 40;
const LEN = 1.4; // beam length, top at y 0 and bottom at y -LEN
const dummy = new Object3D();
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 57.3 + k * 29.1) * 43758.5453;
  return x - Math.floor(x);
};
const SEEDS = Array.from({ length: COUNT }, (_, i) => ({ a: rnd(i, 1) * Math.PI * 2, r: rnd(i, 2), v: 0.05 + rnd(i, 3) * 0.08, o: rnd(i, 4), s: 0.012 + rnd(i, 5) * 0.012 }));

// 40 ice motes drifting up inside the crystal beam, wrapped by modulo. Frozen mid-beam under reduced motion.
export default function BeamMotes() {
  const ref = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < COUNT; i++) {
      const p = SEEDS[i];
      const f = (p.o + t * p.v) % 1; // 0 at the bottom, 1 at the top
      const r = (0.55 - 0.43 * f) * p.r * 0.9; // stays inside the tapered cone
      dummy.position.set(Math.cos(p.a) * r, -LEN * (1 - f), Math.sin(p.a) * r);
      dummy.rotation.set(t * p.v * 4 + i, t * p.v * 3, 0);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, COUNT]} frustumCulled={false} raycast={() => null}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={PALETTE.ice} />
    </instancedMesh>
  );
}
