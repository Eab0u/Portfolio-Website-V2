"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { PALETTE } from "@/lib/palette";
import { openPanel } from "@/lib/panelBus";
import { useSpot } from "./useSpot";
import Tag from "./Tag";

const M = ({ c, e = 0 }: { c: string; e?: number }) => <meshStandardMaterial color={c} emissive={c} emissiveIntensity={e} flatShading />;

// Projects: three crates with a glowing pad in front. Step on the pad to open the window.
export function Crates({ x, z }: { x: number; z: number }) {
  const pad = useRef<Group>(null);
  useSpot({ id: "projects", x: x - 0.9, z: z + 1.1, r: 0.8, auto: true, label: "Projects", onUse: () => openPanel("projects") });
  useFrame((s) => {
    if (pad.current) pad.current.position.y = 0.04 + Math.sin(s.clock.elapsedTime * 2) * 0.015;
  });
  return (
    <group position={[x, 0, z]}>
      {[[0, 0.3, 0, PALETTE.sun], [0.7, 0.3, 0.1, PALETTE.mint], [0.3, 0.9, 0.05, PALETTE.coral]].map(([px, py, pz, c], i) => (
        <mesh key={i} position={[px as number, py as number, pz as number]} rotation={[0, i * 0.35, 0]}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <M c={c as string} e={0.2} />
        </mesh>
      ))}
      <group ref={pad} position={[-0.9, 0.04, 1.1]}>
        <mesh>
          <cylinderGeometry args={[0.7, 0.7, 0.08, 6]} />
          <M c={PALETTE.sun} e={0.8} />
        </mesh>
        <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.3, 0.6, 6]} />
          <meshBasicMaterial color={PALETTE.mint} />
        </mesh>
      </group>
      <Tag y={1.8}>Projects</Tag>
    </group>
  );
}

// Settings: a control box with a lever that flips when used.
export function Lever({ x, z, ry }: { x: number; z: number; ry: number }) {
  const [on, setOn] = useState(false);
  const arm = useRef<Group>(null);
  useSpot({ id: "settings", x, z, r: 1.5, label: "Pull the lever", onUse: () => { setOn((v) => !v); openPanel("settings"); } });
  useFrame((_, dt) => {
    if (arm.current) arm.current.rotation.z += ((on ? -0.8 : 0.8) - arm.current.rotation.z) * Math.min(1, dt * 10);
  });
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.0, 0.9, 0.5]} />
        <M c={PALETTE.violet} />
      </mesh>
      <mesh position={[0, 0.7, 0.28]}>
        <boxGeometry args={[0.6, 0.22, 0.05]} />
        <M c={PALETTE.ice} e={0.7} />
      </mesh>
      <group ref={arm} position={[0, 0.95, 0]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.6, 5]} />
          <M c={PALETTE.offWhite} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <icosahedronGeometry args={[0.1, 0]} />
          <M c={PALETTE.coral} e={0.5} />
        </mesh>
      </group>
      <Tag y={1.9}>Settings</Tag>
    </group>
  );
}
