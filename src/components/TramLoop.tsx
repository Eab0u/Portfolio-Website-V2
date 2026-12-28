"use client";

import { useLayoutEffect, useRef } from "react";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { TRAM_R, TRAM_SQUASH } from "@/lib/tram";
import TramDashes from "./TramDashes";
import TramCar from "./TramCar";
import TramStations from "./TramStations";

const R = TRAM_R; // x radius of the loop; z is squashed so it reads as a wide oval under the ring islands
const SQUASH = TRAM_SQUASH;
const SLEEPERS = 12;

// A low flat tram loop: a night ribbon with an offWhite edge and 12 instanced sleepers. The loop is static; the TramCar on it glides (parked under reduced motion).
export default function TramLoop() {
  const sleepers = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    for (let i = 0; i < SLEEPERS; i++) {
      const a = (i / SLEEPERS) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * R, 0.02, Math.sin(a) * R * SQUASH);
      dummy.rotation.y = -Math.atan2(Math.sin(a), Math.cos(a) * SQUASH); // long side across the track, along the oval's normal
      dummy.updateMatrix();
      sleepers.current?.setMatrixAt(i, dummy.matrix);
    }
    if (sleepers.current) sleepers.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group position={[0, -2.6, -2.5]}>
      <mesh rotation-x={-Math.PI / 2} scale={[1, SQUASH, 1]}>
        <ringGeometry args={[R - 0.28, R + 0.28, 64]} />
        <meshStandardMaterial color={PALETTE.offWhite} emissive={PALETTE.mint} emissiveIntensity={0.4} flatShading polygonOffset polygonOffsetFactor={-1} polygonOffsetUnits={-1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.02} scale={[1, SQUASH, 1]}>
        <ringGeometry args={[R - 0.24, R + 0.24, 64]} />
        <meshStandardMaterial color={PALETTE.navy} emissive={PALETTE.violet} emissiveIntensity={0.15} flatShading polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
      </mesh>
      <instancedMesh ref={sleepers} args={[undefined, undefined, SLEEPERS]} frustumCulled={false}>
        <boxGeometry args={[0.5, 0.03, 0.12]} />
        <meshStandardMaterial color={PALETTE.sand} flatShading />
      </instancedMesh>
      <TramDashes />
      <TramStations />
      <TramCar />
    </group>
  );
}
