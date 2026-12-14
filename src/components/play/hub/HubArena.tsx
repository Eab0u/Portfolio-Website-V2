"use client";

import { PALETTE } from "@/lib/palette";
import { Suspense } from "react";
import ModelErrorBoundary from "../../ModelErrorBoundary";
import HubCar from "./HubCar";
import HubScatter from "./HubScatter";
import { Crates, Lever } from "./HubProps";
import { Lamp, Mailbox, Signboard } from "./HubModels";

const CRYSTALS: [number, number, number, number, string][] = [
  [0, 0, 1.7, 0.32, PALETTE.violet],
  [0.55, 0.2, 1.0, 0.24, PALETTE.mint],
  [-0.5, -0.25, 0.9, 0.22, PALETTE.ice],
];

// The hub as a place: a plaza with a crystal, and one object for each window (About, Projects, Contact, Help, Settings) plus a car to drive.
export default function HubArena() {
  return (
    <group>
      <group position={[0.2, 0.05, -0.9]}>
        {CRYSTALS.map(([x, z, h, w, c], i) => (
          <mesh key={i} position={[x, h / 2, z]} scale={[w, h, w]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.9} flatShading />
          </mesh>
        ))}
      </group>
      <ModelErrorBoundary>
        <Suspense fallback={null}>
          <Signboard x={-3.7} z={-2.3} ry={0.6} />
          <Crates x={3.9} z={-2.5} />
          <Mailbox x={-4.5} z={1.4} ry={1.2} />
          <Lamp x={4.5} z={1.6} />
          <Lever x={0.4} z={-4.5} ry={0} />
        </Suspense>
      </ModelErrorBoundary>
      <HubScatter />
      <HubCar />
    </group>
  );
}
