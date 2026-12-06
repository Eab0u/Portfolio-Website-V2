"use client";

import { useEffect, useMemo } from "react";
import { BoxGeometry, MeshStandardMaterial, OctahedronGeometry } from "three";
import { PALETTE } from "@/lib/palette";

const R = 5.4 + 0.45; // just outside the TramLoop ribbon (same oval)
const SQUASH = 0.5;
const ANGLES = [0.5, 2.6, 4.4]; // where the three stations stand on the loop

// Three small tram stations beside the loop: a sand platform, a coral roof slab on two offWhite posts and a glowing sun lamp.
// Shared geometry and materials; static, so reduced motion needs nothing. Render inside the TramLoop group.
export default function TramStations() {
  const geo = useMemo(() => ({ platform: new BoxGeometry(0.6, 0.06, 0.18), roof: new BoxGeometry(0.5, 0.03, 0.2), lamp: new OctahedronGeometry(0.065), post: new BoxGeometry(0.03, 0.24, 0.03) }), []);
  const mat = useMemo(
    () => ({
      platform: new MeshStandardMaterial({ color: PALETTE.sand, flatShading: true }),
      roof: new MeshStandardMaterial({ color: PALETTE.coral, flatShading: true }),
      post: new MeshStandardMaterial({ color: PALETTE.offWhite, flatShading: true }),
      lamp: new MeshStandardMaterial({ color: PALETTE.sun, emissive: PALETTE.sun, emissiveIntensity: 1.2, flatShading: true }),
    }),
    [],
  );
  useEffect(() => () => { Object.values(geo).forEach((g) => g.dispose()); Object.values(mat).forEach((m) => m.dispose()); }, [geo, mat]);
  return (
    <>
      {ANGLES.map((a) => (
        <group key={a} position={[Math.cos(a) * R, 0.04, Math.sin(a) * R * SQUASH]} rotation={[0, Math.atan2(-Math.cos(a) * SQUASH, -Math.sin(a)), 0]}>
          <mesh geometry={geo.platform} material={mat.platform} />
          {[-0.22, 0.22].map((x) => <mesh key={x} geometry={geo.post} material={mat.post} position={[x, 0.15, -0.06]} />)}
          <mesh geometry={geo.roof} material={mat.roof} position={[0, 0.26, 0]} />
          <mesh geometry={geo.lamp} material={mat.lamp} position={[0.3, 0.3, 0]} />
        </group>
      ))}
    </>
  );
}
