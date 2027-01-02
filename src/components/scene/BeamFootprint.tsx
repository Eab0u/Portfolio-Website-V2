"use client";

import { AdditiveBlending } from "three";
import { useSettings } from "@/context/SettingsContext";
import { PALETTE } from "@/lib/palette";

// A flat 8-sided mint glow pool where the relic beam lands (the beam base sits at y -1.3). Static, so it is the same under
// reduced motion. Skipped on low quality, like the beam.
export default function BeamFootprint() {
  const { quality } = useSettings();
  if (quality === "low") return null;
  return (
    <mesh position={[-5.2, -1.29, -3]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
      <circleGeometry args={[0.3, 8]} />
      <meshBasicMaterial color={PALETTE.mint} transparent opacity={0.28} blending={AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
