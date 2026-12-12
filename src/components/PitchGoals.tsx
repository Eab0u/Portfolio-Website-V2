"use client";

import { useLayoutEffect, useRef } from "react";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";

type Bar = [number, number, number, number, number, number]; // x y z, sx sy sz
const G = 0.07; // goal mouth width (z)
const H = 0.03; // goal height
const N = 0.014; // net depth behind the line
const P = 0.005; // post thickness
const B = 0.002; // net bar thickness
const dummy = new Object3D();

function fill(mesh: InstancedMesh | null, bars: Bar[]) {
  if (!mesh) return;
  bars.forEach(([x, y, z, sx, sy, sz], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

// Two goals at the pitch ends: offWhite posts and crossbar (one instanced mesh) and a net drawn as a
// lattice of thin ice bars (one more), so it reads as mesh and not a solid plane. Static.
export default function PitchGoals({ w }: { w: number }) {
  const frame = useRef<InstancedMesh>(null);
  const net = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const frameBars: Bar[] = [];
    const netBars: Bar[] = [];
    for (const s of [-1, 1]) {
      const x = (s * w) / 2;
      frameBars.push([x, H / 2, -G / 2, P, H, P], [x, H / 2, G / 2, P, H, P], [x, H, 0, P, P, G + P]);
      for (let i = 0; i < 5; i++) netBars.push([x + s * N, H / 2, -G / 2 + (G * i) / 4, B, H, B]);
      for (let k = 1; k <= 3; k++) netBars.push([x + s * N, (H * k) / 3, 0, B, B, G]);
      for (const z of [-G / 2, G / 2]) netBars.push([x + (s * N) / 2, H, z, N, B, B]);
    }
    fill(frame.current, frameBars);
    fill(net.current, netBars);
  }, [w]);
  return (
    <>
      <instancedMesh ref={frame} args={[undefined, undefined, 6]}>
        <boxGeometry />
        <meshStandardMaterial color={PALETTE.offWhite} flatShading />
      </instancedMesh>
      <instancedMesh ref={net} args={[undefined, undefined, 20]}>
        <boxGeometry />
        <meshStandardMaterial color={PALETTE.ice} flatShading />
      </instancedMesh>
    </>
  );
}
