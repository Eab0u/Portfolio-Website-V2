"use client";

import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Object3D, type InstancedMesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const POST = 0.05; // post height
const SWAY = (4 * Math.PI) / 180;
const CLOTH = [PALETTE.coral, PALETTE.garnet, PALETTE.garnet, PALETTE.coral].map((c) => new Color(c));
const dummy = new Object3D();

// Four corner flags: thin offWhite posts (one instanced mesh) and coral and garnet triangle cloths (one instanced mesh).
// The cloths sway 4 degrees; under reduced motion they hold still.
export default function PitchFlags({ w, d }: { w: number; d: number }) {
  const posts = useRef<InstancedMesh>(null);
  const cloths = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => [(sx * w) / 2, (sz * d) / 2]);
  const sway = (t: number) => {
    if (!cloths.current) return;
    corners.forEach(([x, z], i) => {
      dummy.position.set(x + 0.014, POST - 0.014, z);
      dummy.rotation.set(0, 0, -Math.PI / 2 + Math.sin(t * 1.6 + i) * SWAY);
      dummy.updateMatrix();
      cloths.current!.setMatrixAt(i, dummy.matrix);
    });
    cloths.current.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    corners.forEach(([x, z], i) => {
      dummy.position.set(x, POST / 2, z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      posts.current?.setMatrixAt(i, dummy.matrix);
      cloths.current?.setColorAt(i, CLOTH[i]);
    });
    sway(0);
  });
  useFrame((state) => !reduced && sway(state.clock.elapsedTime));
  return (
    <>
      <instancedMesh ref={posts} args={[undefined, undefined, 4]}>
        <boxGeometry args={[0.004, POST, 0.004]} />
        <meshStandardMaterial color={PALETTE.offWhite} flatShading />
      </instancedMesh>
      <instancedMesh ref={cloths} args={[undefined, undefined, 4]}>
        <coneGeometry args={[0.016, 0.03, 3]} />
        <meshStandardMaterial flatShading />
      </instancedMesh>
    </>
  );
}
