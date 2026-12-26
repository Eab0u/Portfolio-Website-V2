"use client";

import { Suspense, useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor, useGLTF } from "@react-three/drei";
import { Vector3, type Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";
import { useTintedIsland } from "@/hooks/useTintedIsland";
import ModelErrorBoundary from "./ModelErrorBoundary";
import FloatingRelic from "./FloatingRelic";
import RuinArch from "./RuinArch";
import IslandProps from "./scene/IslandProps";

// Four small islands in a loose ring behind the hub. Each one swaps its green top for another palette color.
const ISLANDS: readonly { top: string; scale: number; kind?: string }[] = [
  { top: PALETTE.coral, scale: 0.3, kind: "stall" },
  { top: PALETTE.ice, scale: 0.2, kind: "pines" },
  { top: PALETTE.mint, scale: 0.26, kind: "beach" },
  { top: PALETTE.violet, scale: 0.18, kind: "crystals" },
];

const FAR_Z = -3;
const TILT = (3 * Math.PI) / 180; // hover leans the island 3 degrees toward the pointer
const tmp = new Vector3();

function SmallIsland({ top, scale, position, phase, kind, children }: { top: string; scale: number; position: [number, number, number]; phase: number; kind?: string; children?: ReactNode }) {
  const fade = position[2] < FAR_Z ? 0.35 : 0; // the farthest islands sink toward navy for depth
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  const { scene } = useGLTF("/models/island.glb");
  const copy = useTintedIsland(scene, top, fade);
  const [hovered, setHovered] = useState(false);
  const lift = useRef(0);
  const tilt = useRef(0);
  const tiltTo = useRef(0);
  const active = hovered && !reduced;
  useCursor(hovered);
  useFrame((state, delta) => {
    // Hover lifts the island 0.08 units and leans it toward the pointer with an eased lerp (no lift or tilt when reduced motion).
    const k = 1 - Math.exp(-delta * 8);
    lift.current += ((active ? 0.08 : 0) - lift.current) * k;
    tilt.current += ((active ? tiltTo.current : 0) - tilt.current) * k;
    if (ref.current) ref.current.rotation.z = tilt.current;
    if (ref.current) ref.current.position.y = position[1] + lift.current + (reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.5 + phase) * 0.12);
  });
  return (
    <group
      ref={ref}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerMove={(e) => {
        if (ref.current) tiltTo.current = -Math.max(-1, Math.min(1, ref.current.worldToLocal(tmp.copy(e.point)).x / (scale * 2))) * TILT;
      }}
      onPointerOut={() => setHovered(false)}
    >
      <primitive object={copy} scale={scale} />
      {kind && (
        <group scale={scale}>
          <ModelErrorBoundary>
            <Suspense fallback={null}>
              <IslandProps kind={kind} />
            </Suspense>
          </ModelErrorBoundary>
        </group>
      )}
      {children}
    </group>
  );
}

export default function IslandRing() {
  return (
    <group>
      {ISLANDS.map(({ top, scale, kind }, i) => {
        const a = (i / ISLANDS.length) * Math.PI * 2 + 0.9;
        return (
          <SmallIsland key={top} top={top} scale={scale} kind={kind} phase={i * 1.7} position={[Math.cos(a) * 4.6, Math.sin(a) * 1.8 - 0.6, -2 - 1.5 * Math.sin(a + i)]}>
            {i === 0 && <FloatingRelic />}
            {i === 1 && <RuinArch />}
          </SmallIsland>
        );
      })}
    </group>
  );
}
