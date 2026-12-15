"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import type { Group, Mesh } from "three";
import ModelErrorBoundary from "../../ModelErrorBoundary";
import PitchLines from "./PitchLines";
import { playReady } from "@/lib/play";
import { GH, GW, GZ, ball, game, keeper, resetFootball, stepFootball } from "./game";

function Goal() {
  return (
    <group position={[0, 0, -GZ - 0.35]}>
      {[-GW, GW].map((x) => (
        <mesh key={x} position={[x, GH / 2, 0]}>
          <boxGeometry args={[0.12, GH, 0.12]} />
          <meshStandardMaterial color="#f4f1ea" emissive="#f4f1ea" emissiveIntensity={0.3} flatShading />
        </mesh>
      ))}
      <mesh position={[0, GH, 0]}>
        <boxGeometry args={[GW * 2 + 0.12, 0.12, 0.12]} />
        <meshStandardMaterial color="#f4f1ea" emissive="#f4f1ea" emissiveIntensity={0.3} flatShading />
      </mesh>
      <mesh position={[0, GH / 2, -0.25]}>
        <boxGeometry args={[GW * 2, GH, 0.04]} />
        <meshStandardMaterial color="#9be7ff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Keeper() {
  const { scene } = useGLTF("/models/traveler.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const g = useRef<Group>(null);
  useFrame(() => {
    if (!g.current) return;
    g.current.position.set(keeper.x, 0, -GZ + 0.1);
    g.current.rotation.z = -keeper.dive * 1.0;
  });
  return (
    <group ref={g}>
      <primitive object={model} scale={1.25} />
    </group>
  );
}

// Football: a pitch end with a goal and a keeper. Dribble with your feet, shoot with Space.
export default function FootballArena() {
  const b = useRef<Mesh>(null);
  const label = useRef<HTMLSpanElement>(null);
  const last = useRef("");
  useEffect(() => {
    resetFootball();
  }, []);
  useFrame((_, dt) => {
    if (playReady()) stepFootball(Math.min(dt, 0.05));
    if (b.current) {
      b.current.position.set(ball.x, ball.y, ball.z);
      b.current.rotation.x += ball.vz * dt * 3;
      b.current.rotation.z -= ball.vx * dt * 3;
    }
    const txt = `Goals ${game.goals} · Saves ${game.saves}${game.msg ? " · " + game.msg : ""}`;
    if (label.current && txt !== last.current) {
      last.current = txt;
      label.current.textContent = txt;
    }
  });
  return (
    <group>
      <PitchLines />
      <ModelErrorBoundary>
        <Suspense fallback={null}>
          <Goal />
          <Keeper />
        </Suspense>
      </ModelErrorBoundary>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -GZ + 0.8]}>
        <planeGeometry args={[3.4, 0.07]} />
        <meshBasicMaterial color="#f4f1ea" />
      </mesh>
      <mesh ref={b}>
        <icosahedronGeometry args={[0.22, 1]} />
        <meshStandardMaterial color="#fffaf0" emissive="#9be7ff" emissiveIntensity={0.25} flatShading />
      </mesh>
      <Html position={[0, 2.6, -GZ]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <span ref={label} role="status" className="whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/50 px-3 py-1 font-mono text-xs text-[var(--accent)]" />
      </Html>
    </group>
  );
}
