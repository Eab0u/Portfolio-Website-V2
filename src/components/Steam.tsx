"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { InstancedMesh, Object3D } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const PER = 10;
const LIFE = 2;
const dummy = new Object3D();
// Counter tops of the two market stalls, in island space.
const SOURCES: [number, number, number][] = [[-0.4, 0.26, 0.14], [0.38, 0.26, 0.02]];

// Ten offWhite shards per stall rise and shrink away over 2 s. One instanced mesh, one useFrame.
// Nothing is drawn under reduced motion.
export default function Steam() {
  const ref = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh || reduced) return;
    SOURCES.forEach(([sx, sy, sz], s) => {
      for (let i = 0; i < PER; i++) {
        const k = (state.clock.elapsedTime / LIFE + i / PER) % 1;
        const d = dummy;
        d.position.set(sx + Math.sin(i * 2.4 + k * 3) * 0.03, sy + k * 0.22, sz + Math.cos(i * 1.7) * 0.02);
        d.rotation.set(k * 2, i, k);
        d.scale.setScalar(Math.sin(k * Math.PI) * 0.9 + 0.001);
        d.updateMatrix();
        mesh.setMatrixAt(s * PER + i, d.matrix);
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  if (reduced) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, PER * SOURCES.length]} frustumCulled={false}>
      <octahedronGeometry args={[0.032]} />
      <meshStandardMaterial color={PALETTE.offWhite} emissive={PALETTE.offWhite} emissiveIntensity={0.5} flatShading />
    </instancedMesh>
  );
}
