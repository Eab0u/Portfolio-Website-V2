"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const dummy = new Object3D(); // one scratch object for every frame
const LIFE = 0.8; // seconds a puff lives
const SPOTS: [number, number][] = [[-0.2, -0.06], [-0.1, 0.07], [0, -0.03], [0.1, 0.06], [0.2, -0.07], [0.28, 0.02]]; // x, z over the roof

// Six small offWhite shards that rise from the tram car and shrink away in 0.8 s after `startRef` is stamped
// (performance.now() of the click). One instanced mesh, one useFrame, hidden when idle, never shown under reduced motion.
export default function TramPuffs({ startRef }: { startRef: RefObject<number> }) {
  const mesh = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  useFrame(() => {
    const m = mesh.current;
    if (!m || reduced) return;
    const t = (performance.now() - startRef.current) / 1000 / LIFE;
    m.visible = t >= 0 && t < 1;
    if (!m.visible) return;
    for (let i = 0; i < SPOTS.length; i++) {
      dummy.position.set(SPOTS[i][0], 0.14 + t * 0.35 + i * 0.02, SPOTS[i][1]);
      dummy.scale.setScalar(0.005 + 0.05 * (1 - t));
      dummy.rotation.y = i + t * 2;
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, SPOTS.length]} visible={false} frustumCulled={false} raycast={() => null}>
      <octahedronGeometry args={[1]} />
      <meshStandardMaterial color={PALETTE.offWhite} flatShading />
    </instancedMesh>
  );
}
