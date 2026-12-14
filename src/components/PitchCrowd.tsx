"use client";

import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Object3D, type InstancedMesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const COUNT = 24;
const SIZE = 0.012;
const KINDS = [PALETTE.blue, PALETTE.garnet, PALETTE.sun, PALETTE.offWhite].map((c) => new Color(c));
const dummy = new Object3D();
// Fixed pseudo-random 0..1 per fan, so every render and every session looks the same.
const rnd = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

// A distant crowd: 24 tiny cubes in four colors along one long side of the pitch (one instanced mesh).
// Each fan bobs a little on its own phase; under reduced motion they stand still.
export default function PitchCrowd({ w, d }: { w: number; d: number }) {
  const mesh = useRef<InstancedMesh>(null);
  const reduced = useReducedMotion();
  const place = (t: number) => {
    if (!mesh.current) return;
    for (let i = 0; i < COUNT; i++) {
      const hop = reduced ? 0 : Math.max(0, Math.sin(t * (2 + rnd(i, 1) * 2) + rnd(i, 2) * 6)) * 0.008 * (0.4 + rnd(i, 3));
      dummy.position.set(-w / 2 + ((i + 0.5) * w) / COUNT, SIZE / 2 + hop, d / 2 + 0.035 + rnd(i, 4) * 0.012);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    for (let i = 0; i < COUNT; i++) mesh.current?.setColorAt(i, KINDS[Math.floor(rnd(i, 5) * KINDS.length)]);
    place(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- place only reads reduced, w and d
  }, [reduced, w, d]);
  useFrame((state) => !reduced && place(state.clock.elapsedTime));
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]}>
      <boxGeometry args={[SIZE, SIZE, SIZE]} />
      <meshStandardMaterial flatShading />
    </instancedMesh>
  );
}
