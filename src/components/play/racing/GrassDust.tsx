"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";
import { car } from "@/lib/drive";
import { PALETTE } from "@/lib/palette";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HI, LO, ratio } from "./track";

const COUNT = 12;
const LIFE = 0.5; // seconds a puff takes to shrink away
const dummy = new Object3D();
const puffs = Array.from({ length: COUNT }, () => ({ x: 0, y: 0, z: 0, born: -9 }));

// 12 sand puffs kicked up behind the car while it moves off the asphalt, each shrinking away over half a second. Not rendered under reduced motion.
export default function GrassDust() {
  const ref = useRef<InstancedMesh>(null);
  const next = useRef({ i: 0, at: 0 });
  const reduced = useReducedMotion();
  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const r = ratio(car.x, car.z);
    if (car.driving && Math.abs(car.speed) > 1 && (r < LO || r > HI) && t - next.current.at > LIFE / COUNT) {
      const p = puffs[next.current.i];
      next.current.i = (next.current.i + 1) % COUNT;
      next.current.at = t;
      const back = car.speed > 0 ? -0.55 : 0.55;
      p.x = car.x + Math.sin(car.heading) * back + (Math.random() - 0.5) * 0.3;
      p.z = car.z + Math.cos(car.heading) * back + (Math.random() - 0.5) * 0.3;
      p.y = 0.12;
      p.born = t;
    }
    for (let i = 0; i < COUNT; i++) {
      const p = puffs[i];
      const k = Math.min(1, Math.max(0, 1 - (t - p.born) / LIFE));
      dummy.position.set(p.x, p.y + (1 - k) * 0.35, p.z);
      dummy.rotation.set(t * 2 + i, t * 3, 0);
      dummy.scale.setScalar(0.16 * k);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  if (reduced) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={PALETTE.sand} emissive={PALETTE.sand} emissiveIntensity={0.3} flatShading />
    </instancedMesh>
  );
}
