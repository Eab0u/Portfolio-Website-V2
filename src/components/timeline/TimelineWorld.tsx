"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, useTexture } from "@react-three/drei";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import ModelErrorBoundary from "../ModelErrorBoundary";

export type Shot = { week: number; image: string };

const R = 2.7;
const MAX = 7;

function Card({ shot, i, n }: { shot: Shot; i: number; n: number }) {
  const tex = useTexture(shot.image);
  const a = (i / n) * Math.PI * 2;
  const reduced = useReducedMotion();
  const face = (
    <>
      <mesh>
        <planeGeometry args={[2.4, 1.5]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[2.5, 1.6]} />
        <meshBasicMaterial color="#9be7ff" />
      </mesh>
    </>
  );
  return (
    <group position={[Math.sin(a) * R, 0, Math.cos(a) * R]} rotation={[0, a, 0]}>
      {reduced ? face : <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.05}>{face}</Float>}
    </group>
  );
}

function Ring({ shots }: { shots: Shot[] }) {
  const g = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame((_, dt) => {
    if (g.current && !reduced) g.current.rotation.y += dt * 0.12;
  });
  return (
    <group ref={g} position={[0, 0, -R]}>
      {shots.map((s, i) => (
        <Card key={s.week} shot={s} i={i} n={shots.length} />
      ))}
    </group>
  );
}

// A slow carousel of the weekly snapshots floating in a ring, one card per week. Decorative: the readable list sits below it.
export default function TimelineWorld({ shots }: { shots: Shot[] }) {
  const reduced = useReducedMotion();
  const recent = shots.slice(0, MAX); // newest first; more cards would overlap on the ring and cost GPU memory
  if (recent.length === 0) return null;
  return (
    <div aria-hidden className="h-[46vh] w-full max-w-5xl">
      <ModelErrorBoundary>
        <Canvas dpr={[1, 1.5]} frameloop={reduced ? "demand" : "always"} camera={{ position: [0, 0.2, 5.2], fov: 42 }}>
          <Suspense fallback={null}>
            <Ring shots={recent} />
          </Suspense>
        </Canvas>
      </ModelErrorBoundary>
    </div>
  );
}
