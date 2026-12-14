"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor } from "@react-three/drei";
import type { Mesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const R = 0.011; // ball radius
const REST_Y = 0.006 + R; // sits on the pitch deck
const KICK_S = 0.7; // flight toward the goal
const TOTAL_S = 1.5; // flight plus roll back
const HOP_S = 0.3;

// A low-poly ball (icosahedron, detail 1) on the center spot. Click kicks it on a short arc toward a goal, then it
// rolls back after 1.5 s. Goals alternate each kick. Reduced motion gives a 0.3 s hop only.
export default function PitchBall({ w, onKick }: { w: number; onKick?: () => void }) {
  const ref = useRef<Mesh>(null);
  const reduced = useReducedMotion();
  const t = useRef(-1);
  const side = useRef(1);
  const [hover, setHover] = useState(false);
  useCursor(hover);
  useFrame((_, delta) => {
    const m = ref.current;
    if (!m || t.current < 0) return;
    t.current += delta;
    const total = reduced ? HOP_S : TOTAL_S;
    if (t.current >= total) {
      t.current = -1;
      m.position.set(0, REST_Y, 0);
      return;
    }
    if (reduced) return void (m.position.y = REST_Y + 0.02 * Math.sin((t.current / HOP_S) * Math.PI));
    const goalX = side.current * w * 0.42;
    const out = Math.min(t.current / KICK_S, 1);
    const stay = 1 - Math.max((t.current - KICK_S) / (TOTAL_S - KICK_S), 0);
    m.position.x = goalX * (1 - (1 - out) ** 2) * stay;
    m.position.y = REST_Y + 0.035 * Math.sin(out * Math.PI) * stay;
    m.rotation.z = -side.current * t.current * 9;
  });
  return (
    <mesh ref={ref} position={[0, REST_Y, 0]}>
      <icosahedronGeometry args={[R, 1]} />
      <meshStandardMaterial color={PALETTE.offWhite} flatShading />
      {/* Invisible, larger hit area so the ball is easy to tap on touch screens. */}
      <mesh
        onPointerDown={() => {
          if (t.current >= 0) return;
          side.current = -side.current;
          t.current = 0;
          onKick?.();
        }}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <sphereGeometry args={[0.03, 8, 6]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </mesh>
  );
}
