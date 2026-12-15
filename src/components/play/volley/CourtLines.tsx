"use client";

import { HX, HZ } from "./court";

const T = 0.07; // line thickness
const Y = 0.03;

// Painted court lines on the sand: boundary, centre line under the net, and an attack line on each side.
export default function CourtLines() {
  const bars: [number, number, number, number][] = [
    [0, HZ, HX * 2 + T, T],
    [0, -HZ, HX * 2 + T, T],
    [HX, 0, T, HZ * 2],
    [-HX, 0, T, HZ * 2],
    [0, 0, HX * 2, T],
    [0, HZ / 3, HX * 2, T],
    [0, -HZ / 3, HX * 2, T],
  ];
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, Y, 0]}>
      {bars.map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, -z, 0]}>
          <planeGeometry args={[w, d]} />
          <meshBasicMaterial color="#fff6e0" transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}
