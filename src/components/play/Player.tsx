"use client";

import { Suspense, useRef } from "react";
import ModelErrorBoundary from "../ModelErrorBoundary";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ARENA_R, PLAYER_SPEED, cam, player, playReady } from "@/lib/play";
import { isSprinting, readMove } from "@/lib/controls";
import { car, stepCar } from "@/lib/drive";
import Traveler from "./Traveler";

const EDGE = ARENA_R - 0.35; // keep the avatar's feet on the grass

// Shortest signed angle from a to b.
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

// The walking avatar: a faceted traveler in a coat. Moves relative to the camera, turns to face its way, bobs as it walks.
export default function Player({ footballer = false }: { footballer?: boolean }) {
  const root = useRef<Group>(null);
  const body = useRef<Group>(null);
  const reduced = useReducedMotion();
  const moveRef = useRef({ x: 0, y: 0 });
  const dirRef = useRef({ x: 0, z: 1 });
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const move = moveRef.current;
    const dir = dirRef.current;
    const has = playReady() ? readMove(move) : (move.x = move.y = 0, false); // no steering during the dive
    if (car.driving) {
      // Riding the hub car: it drives, the avatar is hidden, and the camera swings in behind it.
      stepCar(dt, move, isSprinting());
      player.x = car.x;
      player.z = car.z;
      player.heading = car.heading;
      player.speed = Math.abs(car.speed);
      if (car.speed > 0.6) cam.yaw += turnTo(cam.yaw, car.heading + Math.PI) * (1 - Math.exp(-dt * 1.6));
      if (root.current) root.current.visible = false;
      return;
    }
    if (root.current) root.current.visible = true;
    const mag = Math.min(1, Math.hypot(move.x, move.y));
    const c = Math.cos(cam.yaw);
    const s = Math.sin(cam.yaw);
    if (has) {
      const wx = move.x * c + move.y * s;
      const wz = -move.x * s + move.y * c;
      const l = Math.hypot(wx, wz) || 1;
      dir.x = wx / l;
      dir.z = wz / l;
    }
    const target = has ? PLAYER_SPEED * mag * (isSprinting() ? 1.6 : 1) : 0;
    player.speed += (target - player.speed) * (1 - Math.exp(-dt * 10));
    player.x += dir.x * player.speed * dt;
    player.z += dir.z * player.speed * dt;
    const r = Math.hypot(player.x, player.z);
    if (r > EDGE) {
      player.x *= EDGE / r;
      player.z *= EDGE / r;
    }
    if (player.speed > 0.1) player.heading += turnTo(player.heading, Math.atan2(dir.x, dir.z)) * (1 - Math.exp(-dt * 14));
    const g = root.current;
    if (!g) return;
    g.position.set(player.x, 0, player.z);
    g.rotation.y = player.heading;
    if (body.current) {
      const walk = player.speed / PLAYER_SPEED;
      const t = state.clock.elapsedTime;
      body.current.position.y = reduced ? 0 : Math.abs(Math.sin(t * 9)) * 0.07 * walk;
      body.current.rotation.x = reduced ? 0 : 0.12 * walk;
      body.current.rotation.z = reduced ? 0 : Math.sin(t * 9) * 0.06 * walk;
    }
  });
  return (
    <group ref={root}>
      <group ref={body}>
        <ModelErrorBoundary>
          <Suspense fallback={null}>
            <Traveler reduced={reduced} footballer={footballer} />
          </Suspense>
        </ModelErrorBoundary>
      </group>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.38, 12]} />
        <meshBasicMaterial color="#000" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
