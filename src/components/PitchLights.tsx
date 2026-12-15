"use client";

import { useSettings } from "@/context/SettingsContext";
import { PALETTE } from "@/lib/palette";

const LAMP_Y = 0.1; // lamp height above the pitch plane

// Two floodlights above opposite pitch corners: a small emissive sun octahedron each, plus one shared sun point
// light above the pitch center (skipped on low quality). Static, so it shares the island bob and needs no motion rule.
export default function PitchLights({ w, d }: { w: number; d: number }) {
  const { quality } = useSettings();
  return (
    <>
      {[[-1, -1], [1, 1]].map(([sx, sz]) => (
        <group key={sx} position={[(sx * w) / 2, 0, (sz * d) / 2]}>
          <mesh position-y={LAMP_Y / 2}>
            <boxGeometry args={[0.004, LAMP_Y, 0.004]} />
            <meshStandardMaterial color={PALETTE.night} flatShading />
          </mesh>
          <mesh position-y={LAMP_Y + 0.008}>
            <octahedronGeometry args={[0.009, 0]} />
            <meshStandardMaterial color={PALETTE.sun} emissive={PALETTE.sun} emissiveIntensity={0.4} flatShading />
          </mesh>
        </group>
      ))}
      {quality !== "low" && <pointLight position={[0, LAMP_Y * 3, 0]} color={PALETTE.sun} intensity={1} distance={2.5} />}
    </>
  );
}
