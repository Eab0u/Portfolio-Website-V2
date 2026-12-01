"use client";

import { PALETTE } from "@/lib/palette";

const POSTS: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

// A generic market stall: violet counter, four thin posts, a striped awning of 5 flat slabs (coral and offWhite).
// Units are local; the parent sets position, rotation and scale.
export default function Stall(props: { position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  return (
    <group {...props}>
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
          <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} flatShading />
        </mesh>
        );
      })}
    </group>
  );
}
