"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Object3D, type Group, type InstancedMesh, type Mesh, type MeshStandardMaterial } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { facetDisc } from "@/lib/facetDisc";
import { PALETTE } from "@/lib/palette";
import { reveal } from "@/lib/sceneReady";

const N = 56;
const ASSEMBLE = 2.1; // seconds until the island is whole
const COLORS = [PALETTE.mint, PALETTE.ice, PALETTE.violet, PALETTE.coral, PALETTE.sun];

// Strata bands under the grass (y, height, top radius, bottom radius, color) and the crystal cluster (x, z, height, width, color).
const STRATA: [number, number, number, number, string][] = [
  [-0.1, 0.2, 1.5, 1.42, PALETTE.sand],
  [-0.32, 0.26, 1.42, 1.3, PALETTE.coral],
  [-0.56, 0.22, 1.3, 1.22, PALETTE.ice],
];
const CRYSTALS: [number, number, number, number, string][] = [
  [0, 0, 1.5, 0.3, PALETTE.violet],
  [0.5, 0.15, 0.9, 0.22, PALETTE.mint],
  [-0.45, -0.2, 0.8, 0.2, PALETTE.ice],
  [0.1, -0.5, 0.6, 0.16, PALETTE.mint],
];

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.7 + salt * 57.3) * 24634.6345;
  return x - Math.floor(x);
}
const ease = (k: number) => 1 - (1 - k) ** 3;
const dummy = new Object3D();

// The loading screen, in 3D: faceted shards fly in from every side and lock together into a floating island with a
// spinning crystal. When the preloader leaves, it shrinks away and the real hub pops in. Procedural, so it needs no downloads.
export default function LoaderIsland() {
  const root = useRef<Group>(null);
  const body = useRef<Group>(null);
  const gem = useRef<Group>(null);
  const shards = useRef<InstancedMesh>(null);
  const t0 = useRef(-1);
  const reduced = useReducedMotion();
  const top = useMemo(() => facetDisc(1.5, 4, 16, ["#52f0a0", "#3ddc84", "#2fbf72"], "#18c7d8", 0.35, 5), []);
  const parts = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const a = rand(i, 1) * 6.28;
        const r = Math.sqrt(rand(i, 2)) * 1.45;
        const under = rand(i, 3) > 0.5;
        const to = [Math.cos(a) * r, under ? -(1.5 - r) * 1.1 - 0.1 : 0.03, Math.sin(a) * r];
        const b = rand(i, 4) * 6.28;
        const c = rand(i, 5) * 2 - 1;
        const d = 7 + rand(i, 6) * 4;
        const from = [Math.cos(b) * Math.sqrt(1 - c * c) * d, c * d, Math.sin(b) * Math.sqrt(1 - c * c) * d];
        return { to, from, delay: rand(i, 7) * 0.9, size: 0.16 + rand(i, 8) * 0.14, spin: rand(i, 9) * 8 };
      }),
    [],
  );
  useEffect(() => () => top.dispose(), [top]);
  useLayoutEffect(() => {
    parts.forEach((_, i) => shards.current?.setColorAt(i, new Color(COLORS[i % COLORS.length])));
    if (shards.current?.instanceColor) shards.current.instanceColor.needsUpdate = true;
  }, [parts]);
  useFrame((state) => {
    if (t0.current < 0) t0.current = state.clock.elapsedTime;
    const el = reduced ? ASSEMBLE + 1 : state.clock.elapsedTime - t0.current;
    const g = root.current;
    if (!g) return;
    const lt = reveal.start < 0 ? 0 : reduced ? 1 : (performance.now() - reveal.start) / 700;
    g.visible = lt < 1;
    if (lt >= 1) return; // done: stop updating the shards every frame
    g.scale.setScalar(Math.max(0.001, 1 - ease(Math.min(1, lt))));
    g.rotation.y = el * 0.35;
    const m = shards.current;
    if (m) {
      parts.forEach((p, i) => {
        const k = ease(Math.min(1, Math.max(0, (el - p.delay) / 1.1)));
        dummy.position.set(p.from[0] + (p.to[0] - p.from[0]) * k, p.from[1] + (p.to[1] - p.from[1]) * k, p.from[2] + (p.to[2] - p.from[2]) * k);
        dummy.rotation.set((1 - k) * p.spin, (1 - k) * p.spin * 0.7, 0);
        dummy.scale.setScalar(el > ASSEMBLE ? 0 : p.size * (0.5 + 0.5 * k));
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    }
    if (body.current) {
      const k = ease(Math.min(1, Math.max(0, (el - (ASSEMBLE - 0.5)) / 0.6)));
      body.current.visible = k > 0;
      const punch = Math.max(0, 1 - Math.abs(el - ASSEMBLE - 0.1) / 0.25) * 0.06; // a small thump as the island locks
      body.current.scale.setScalar(0.85 + 0.15 * k + punch);
    }
    if (gem.current) {
      const k = ease(Math.min(1, Math.max(0, (el - ASSEMBLE) / 0.6)));
      gem.current.scale.setScalar(k);
      gem.current.rotation.y = el * 0.9;
      const flare = 0.9 + 2.2 * Math.max(0, 1 - Math.abs(el - ASSEMBLE - 0.35) / 0.5); // the crystals flare once at lock-in
      gem.current.traverse((o) => {
        const mat = (o as Mesh).material as MeshStandardMaterial | undefined;
        if (mat) mat.emissiveIntensity = flare;
      });
    }
  });
  return (
    <group ref={root} position={[0, -0.6, 0]} scale={1.2}>
      <instancedMesh ref={shards} args={[undefined, undefined, N]} frustumCulled={false}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshStandardMaterial flatShading emissiveIntensity={0.4} />
      </instancedMesh>
      <group ref={body} visible={false}>
        <mesh geometry={top}>
          <meshStandardMaterial vertexColors flatShading />
        </mesh>
        {STRATA.map(([y, h, rTop, rBot, color], i) => (
          <mesh key={i} position={[0, y, 0]}>
            <cylinderGeometry args={[rTop, rBot, h, 9]} />
            <meshStandardMaterial color={color} flatShading />
          </mesh>
        ))}
        <mesh position={[0, -1.25, 0]} rotation={[Math.PI, 0.3, 0]}>
          <coneGeometry args={[1.18, 1.5, 8]} />
          <meshStandardMaterial color={PALETTE.violet} flatShading />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.cos(i * 2.1) * 0.5, -2.1, Math.sin(i * 2.1) * 0.5]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.2, 0.7, 5]} />
            <meshStandardMaterial color={PALETTE.coral} flatShading />
          </mesh>
        ))}
      </group>
      <group ref={gem} position={[0, 0.05, 0]} scale={0.001}>
        {CRYSTALS.map(([x, z, h, w, color], i) => (
          <mesh key={i} position={[x, h / 2, z]} scale={[w, h, w]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} flatShading />
          </mesh>
        ))}
      </group>
    </group>
  );
}
