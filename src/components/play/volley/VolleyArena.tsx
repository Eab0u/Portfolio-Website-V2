"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import type { Group, Mesh } from "three";
import ModelErrorBoundary from "../../ModelErrorBoundary";
import { ball, bot, game, resetGame, stepGame } from "./game";
import { BALL_R, WIN } from "./court";
import CourtLines from "./CourtLines";
import { playReady } from "@/lib/play";

function Clone({ file, ...p }: { file: string; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number | [number, number, number] }) {
  const { scene } = useGLTF(file);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} {...p} />;
}

// Volleyball: one palm, the net and the referee chair facing each other, and a real rally against a bot. Space to serve and hit.
export default function VolleyArena() {
  const b = useRef<Mesh>(null);
  const shadow = useRef<Mesh>(null);
  const npc = useRef<Group>(null);
  const label = useRef<HTMLSpanElement>(null);
  const last = useRef("");
  useEffect(() => {
    resetGame();
  }, []);
  useFrame((_, dt) => {
    if (playReady()) stepGame(Math.min(dt, 0.05));
    if (b.current) b.current.position.set(ball.x, ball.y, ball.z);
    if (shadow.current) {
      shadow.current.position.set(ball.x, 0.04, ball.z);
      shadow.current.scale.setScalar(Math.max(0.3, 1 - ball.y * 0.18));
    }
    if (npc.current) {
      npc.current.position.set(bot.x, 0, bot.z);
      npc.current.rotation.y += (Math.atan2(ball.x - bot.x, ball.z - bot.z) - npc.current.rotation.y) * Math.min(1, dt * 8);
    }
    const txt = `You ${game.you} : ${game.bot} Bot (first to ${WIN})${game.msg ? " · " + game.msg : ""}`;
    if (label.current && txt !== last.current) {
      last.current = txt;
      label.current.textContent = txt;
    }
  });
  return (
    <group>
      <CourtLines />
      <ModelErrorBoundary>
        <Suspense fallback={null}>
          <Clone file="/models/volleyball-net.glb" scale={1.4} />
          <Clone file="/models/referee-chair.glb" position={[3.4, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={0.8} />
          <Clone file="/models/palm.glb" position={[-3.9, 0, 3.4]} scale={0.7} />
          <group ref={npc}>
            <Clone file="/models/traveler.glb" scale={1.25} />
          </group>
        </Suspense>
      </ModelErrorBoundary>
      <mesh ref={b}>
        <icosahedronGeometry args={[BALL_R, 1]} />
        <meshStandardMaterial color="#fff2c0" emissive="#ffb347" emissiveIntensity={0.5} flatShading />
      </mesh>
      <mesh ref={shadow} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.28, 10]} />
        <meshBasicMaterial color="#000" transparent opacity={0.3} />
      </mesh>
      <Html position={[0, 3.2, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <span ref={label} role="status" className="whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/50 px-3 py-1 font-mono text-xs text-[var(--accent)]" />
      </Html>
    </group>
  );
}
