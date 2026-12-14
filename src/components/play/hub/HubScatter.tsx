"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, Object3D, type InstancedMesh } from "three";
import { ARENA_R } from "@/lib/play";
import { PALETTE } from "@/lib/palette";

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.7 + salt * 57.3) * 24634.6345;
  return x - Math.floor(x);
}
const KEEP_CLEAR: [number, number, number][] = [[-3.7, -2.3, 1.6], [3.9, -2.5, 2.2], [-4.5, 1.4, 1.2], [4.5, 1.6, 1.0], [0.4, -4.5, 1.2], [-1.6, 3.6, 1.8], [0.2, -0.9, 2.0], [0, 2.2, 0.8]];
const BLADE = ["#2fbf72", "#1f9c5f", "#7cf0c8"];
const FLOWER = [PALETTE.sun, PALETTE.coral, PALETTE.ice];
const SPOTS = 64;
const BLADES = SPOTS * 3;
const FLOWERS = 22;
const TILES = 10;

// Tertiary detail for the plaza, three instanced draw calls: clusters of thin grass blades, a few small flowers, and sand tiles in a ring around the crystal.
export default function HubScatter() {
  const blades = useRef<InstancedMesh>(null);
  const flowers = useRef<InstancedMesh>(null);
  const tiles = useRef<InstancedMesh>(null);
  const spots = useMemo(() => {
    const out: { x: number; z: number; s: number }[] = [];
    for (let i = 0; out.length < SPOTS && i < 900; i++) {
      const a = rand(i, 1) * 6.28;
      const r = Math.sqrt(rand(i, 2)) * (ARENA_R - 0.8);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (KEEP_CLEAR.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue;
      out.push({ x, z, s: 0.7 + rand(i, 3) * 0.6 });
    }
    return out;
  }, []);
  useLayoutEffect(() => {
    const d = new Object3D();
    const c = new Color();
    spots.forEach((t, i) => {
      for (let k = 0; k < 3; k++) {
        d.position.set(t.x + (k - 1) * 0.07 * t.s, 0.14 * t.s, t.z + (k % 2) * 0.05);
        d.rotation.set((k - 1) * 0.25, rand(i, 4 + k) * 6.28, (1 - k) * 0.2);
        d.scale.set(0.05 * t.s, 0.32 * t.s, 0.05 * t.s);
        d.updateMatrix();
        blades.current?.setMatrixAt(i * 3 + k, d.matrix);
        blades.current?.setColorAt(i * 3 + k, c.set(BLADE[(i + k) % BLADE.length]));
      }
      if (i < FLOWERS) {
        d.position.set(t.x + 0.12, 0.34, t.z - 0.06);
        d.rotation.set(0, i, 0);
        d.scale.setScalar(0.1);
        d.updateMatrix();
        flowers.current?.setMatrixAt(i, d.matrix);
        flowers.current?.setColorAt(i, c.set(FLOWER[i % FLOWER.length]));
      }
    });
    for (const m of [blades.current, flowers.current]) {
      if (!m) continue;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    for (let i = 0; i < TILES; i++) {
      const a = (i / TILES) * Math.PI * 2;
      d.position.set(0.2 + Math.cos(a) * 1.9, 0.03, -0.9 + Math.sin(a) * 1.9);
      d.rotation.set(0, a, 0);
      d.scale.set(1, 1, 1);
      d.updateMatrix();
      tiles.current?.setMatrixAt(i, d.matrix);
    }
    if (tiles.current) tiles.current.instanceMatrix.needsUpdate = true;
  }, [spots]);
  return (
    <>
      <instancedMesh ref={blades} args={[undefined, undefined, BLADES]}>
        <coneGeometry args={[1, 1, 3]} />
        <meshStandardMaterial flatShading />
      </instancedMesh>
      <instancedMesh ref={flowers} args={[undefined, undefined, FLOWERS]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial flatShading emissive="#ffffff" emissiveIntensity={0.25} />
      </instancedMesh>
      <instancedMesh ref={tiles} args={[undefined, undefined, TILES]}>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 6]} />
        <meshStandardMaterial color={PALETTE.sand} emissive={PALETTE.sand} emissiveIntensity={0.35} flatShading />
      </instancedMesh>
    </>
  );
}
