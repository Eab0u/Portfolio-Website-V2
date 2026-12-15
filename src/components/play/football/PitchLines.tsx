"use client";

import { GW, GZ } from "./game";

const T = 0.07;

// Painted lines in front of the goal: the six-yard box, a bigger penalty box, a penalty spot and the penalty arc.
export default function PitchLines() {
  const gz = -GZ + 0.8; // goal line
  const box1 = { w: GW * 2 + 1.2, d: 1.0 };
  const box2 = { w: GW * 2 + 3.4, d: 2.6 };
  const rect = (w: number, d: number) => [
    [0, gz + d, w + T, T],
    [-w / 2, gz + d / 2, T, d],
    [w / 2, gz + d / 2, T, d],
  ];
  const bars = [...rect(box1.w, box1.d), ...rect(box2.w, box2.d)];
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
      {bars.map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, -z, 0]}>
          <planeGeometry args={[w, d]} />
          <meshBasicMaterial color="#f4f1ea" transparent opacity={0.8} />
        </mesh>
      ))}
      <mesh position={[0, -(gz + 1.9), 0]}>
        <circleGeometry args={[0.08, 8]} />
        <meshBasicMaterial color="#f4f1ea" />
      </mesh>
      <mesh position={[0, -(gz + 1.9), 0]}>
        <ringGeometry args={[0.7 - T, 0.7, 24, 1, Math.PI * 1.18, Math.PI * 0.64]} />
        <meshBasicMaterial color="#f4f1ea" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}
