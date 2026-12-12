"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useCursor } from "@react-three/drei";
import type { MeshStandardMaterial } from "three";
import { PALETTE } from "@/lib/palette";

const POSTS: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

// A generic market stall: violet counter, four thin posts, a striped awning of 5 flat slabs (coral and offWhite).
// Units are local; the parent sets position, rotation and scale.
// Hover: pointer cursor and the awning glows 0.3 brighter over 0.2 s. Click: a small "Fresh" pill that fades over 3 s.
export default function Stall(props: { position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  const [hovered, setHovered] = useState(false);
  const [clicks, setClicks] = useState(0);
  const mats = useRef<(MeshStandardMaterial | null)[]>([]);
  useCursor(hovered);
  useFrame((_, delta) => {
    const target = 0.35 + (hovered ? 0.3 : 0);
    const first = mats.current.find(Boolean);
    if (!first || Math.abs(target - first.emissiveIntensity) < 0.002) return; // settled: no per-frame work
    const k = 1 - Math.exp(-delta * 15);
    for (const m of mats.current) if (m) m.emissiveIntensity += (target - m.emissiveIntensity) * k;
  });
  useEffect(() => {
    if (!clicks) return;
    const t = setTimeout(() => setClicks(0), 3000);
    return () => clearTimeout(t);
  }, [clicks]);
  return (
    <group
      {...props}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onPointerDown={(e) => {
        e.stopPropagation();
        setClicks((n) => n + 1);
      }}
    >
      {clicks > 0 && (
        <Html position={[0, 0.55, 0]} center style={{ pointerEvents: "none", userSelect: "none" }}>
          <div
            key={clicks}
            className="stall-pill whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[13px] font-semibold tracking-wide"
            style={{ background: `${PALETTE.navy}d9`, borderColor: PALETTE.coral, color: PALETTE.offWhite }}
          >
            Fresh
          </div>
        </Html>
      )}
      <mesh position={[0, 0.07, 0.04]}>
        <boxGeometry args={[0.5, 0.14, 0.18]} />
        <meshStandardMaterial color={PALETTE.violet} emissive={PALETTE.violet} emissiveIntensity={0.25} flatShading />
      </mesh>
      <mesh position={[0, 0.15, 0.04]}>
        <boxGeometry args={[0.52, 0.02, 0.2]} />
        <meshStandardMaterial color={PALETTE.sun} emissive={PALETTE.sun} emissiveIntensity={0.4} flatShading />
      </mesh>
      {POSTS.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x * 0.24, 0.17, z * 0.1]}>
          <boxGeometry args={[0.02, 0.34, 0.02]} />
          <meshStandardMaterial color={PALETTE.offWhite} flatShading />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4].map((i) => {
        const c = i % 2 ? PALETTE.offWhite : PALETTE.coral;
        return (
        <mesh key={i} position={[(i - 2) * 0.1, 0.35, 0]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[0.1, 0.015, 0.26]} />
          <meshStandardMaterial ref={(m) => { mats.current[i] = m; }} color={c} emissive={c} emissiveIntensity={0.35} flatShading />
        </mesh>
        );
      })}
    </group>
  );
}
