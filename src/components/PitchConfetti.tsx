"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Object3D, type InstancedMesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const N = 18;
const DELAY = 0.7; // matches KICK_S in PitchBall: the ball reaches the goal
const LIFE = 1.3;
const dummy = new Object3D();
const COLORS = [PALETTE.coral, PALETTE.sun, PALETTE.mint, PALETTE.violet, PALETTE.ice, PALETTE.offWhite];

// A small confetti burst at the goal end when a kick scores (goals count goes up). One instanced mesh of 18 tiny tetrahedra
// that fly up and out, tumble and fall in 1.3 s. Not rendered at all under reduced motion.
export default function PitchConfetti({ w, goals }: { w: number; goals: number }) {
  const ref = useRef<InstancedMesh>(null);
  const t = useRef(LIFE); // seconds since the ball landed; idle at LIFE
  const x0 = (goals % 2 === 1 ? -1 : 1) * w * 0.42; // goals alternate sides, first kick goes to -x
  const reduced = useReducedMotion();
  const seeds = useMemo(() => Array.from({ length: N }, (_, i) => ({ a: (i / N) * Math.PI * 2, v: 0.04 + (i % 5) * 0.01, s: 0.01 + (i % 3) * 0.004 })), []);
  useLayoutEffect(() => {
    COLORS.forEach((c, k) => { for (let i = k; i < N; i += COLORS.length) ref.current?.setColorAt(i, new Color(c)); });
  }, [reduced]);
  const fired = useRef(0); // the goals count already celebrated, so a reduced-motion change never re-fires it
  useEffect(() => {
    if (goals > fired.current && !reduced) t.current = -DELAY;
    fired.current = goals;
  }, [goals, reduced]);
  useFrame((_, dt) => {
    const m = ref.current;
    if (!m || t.current >= LIFE) return void (m && (m.visible = false));
    t.current += dt;
    m.visible = t.current >= 0;
    if (!m.visible) return;
    const k = t.current;
    for (let i = 0; i < N; i++) {
      const { a, v, s } = seeds[i];
      dummy.position.set(x0 + Math.cos(a) * v * k, 0.03 + 0.09 * k - 0.07 * k * k, Math.sin(a) * v * k);
      dummy.rotation.set(k * 6 + i, k * 5, 0);
      dummy.scale.setScalar(s * (1 - k / LIFE));
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });
  if (reduced) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} visible={false} frustumCulled={false} raycast={() => null}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshBasicMaterial />
    </instancedMesh>
  );
}
