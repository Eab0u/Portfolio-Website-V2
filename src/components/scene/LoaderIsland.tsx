"use client";

import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Color, Object3D, type Group, type InstancedMesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";
import { reveal } from "@/lib/sceneReady";

const N = 56;
const ASSEMBLE = 2.1; // seconds until the island is whole
const COLORS = [PALETTE.mint, PALETTE.ice, PALETTE.violet, PALETTE.coral, PALETTE.sun];

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.7 + salt * 57.3) * 24634.6345;
  return x - Math.floor(x);
}
const ease = (k: number) => 1 - (1 - k) ** 3;
const dummy = new Object3D();

function Model({ file, scale }: { file: string; scale: number }) {
  const { scene } = useGLTF(file);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} scale={scale} />;
}

// The loading screen, in 3D: faceted shards fly in from every side and lock together into a floating island with a
// spinning crystal. When the preloader leaves, it shrinks away and the real hub pops in. The shards are procedural; the island and crystals are the real models.
export default function LoaderIsland() {
  const root = useRef<Group>(null);
  const body = useRef<Group>(null);
  const gem = useRef<Group>(null);
  const shards = useRef<InstancedMesh>(null);
  const t0 = useRef(-1);
  const reduced = useReducedMotion();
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
    }
  });
  return (
    <group ref={root} position={[0, -0.6, 0]} scale={1.2}>
      <instancedMesh ref={shards} args={[undefined, undefined, N]} frustumCulled={false}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshStandardMaterial flatShading emissiveIntensity={0.4} />
      </instancedMesh>
      <group ref={body} visible={false}>
        <Suspense fallback={null}>
          <Model file="/models/island.glb" scale={0.68} />
        </Suspense>
      </group>
      <group ref={gem} position={[0, 0.05, 0]} scale={0.001}>
        <Suspense fallback={null}>
          <Model file="/models/crystals.glb" scale={0.5} />
        </Suspense>
      </group>
    </group>
  );
}
