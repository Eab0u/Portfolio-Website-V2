"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Object3D, type InstancedMesh } from "three";
import { ARENA_R, type PlayId } from "@/lib/play";
import { PALETTE } from "@/lib/palette";
import { THEME } from "./arenaTheme";

const STUDS = 22;

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.7 + salt * 57.3) * 24634.6345;
  return x - Math.floor(x);
}

// Glowing studs on the lip (one instanced draw call) plus lit boulders just inside the edge.
export default function ArenaRim({ id }: { id: PlayId }) {
  const t = THEME[id];
  const ref = useRef<InstancedMesh>(null);
  const rocks = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ a: rand(i, 1) * 6.28, r: ARENA_R - 1 + rand(i, 2) * 0.5, s: 0.28 + rand(i, 3) * 0.3, c: [PALETTE.violet, PALETTE.coral, PALETTE.sun][i % 3] })), []);
  useLayoutEffect(() => {
    const d = new Object3D();
    for (let i = 0; i < STUDS; i++) {
      const a = (i / STUDS) * Math.PI * 2;
      d.position.set(Math.cos(a) * (ARENA_R + 0.4), 0.12, Math.sin(a) * (ARENA_R + 0.4));
      d.rotation.set(0, -a, 0);
      d.updateMatrix();
      ref.current?.setMatrixAt(i, d.matrix);
    }
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, STUDS]}>
        <boxGeometry args={[0.4, 0.22, 0.24]} />
        <meshStandardMaterial color={t.rim} emissive={t.rim} emissiveIntensity={1.1} flatShading />
      </instancedMesh>
      {rocks.map((r, i) => (
        <group key={i} position={[Math.cos(r.a) * r.r, r.s * 0.45, Math.sin(r.a) * r.r]} rotation={[r.a, r.a * 2, 0]} scale={r.s}>
          <mesh>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={r.c} emissive={r.c} emissiveIntensity={0.25} flatShading />
          </mesh>
          <mesh position={[0.25, 0.7, 0.1]} scale={0.45}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={PALETTE.ice} emissive={PALETTE.ice} emissiveIntensity={0.5} flatShading />
          </mesh>
        </group>
      ))}
    </>
  );
}
