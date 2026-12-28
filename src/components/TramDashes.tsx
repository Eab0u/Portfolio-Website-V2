"use client";

import { useLayoutEffect, useRef } from "react";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { TRAM_R, TRAM_SQUASH } from "@/lib/tram";

const DASHES = 40;

// A dashed ice center line along the tram ribbon, 40 instanced thin quads, so the ribbon reads as a road and gives scale. Static.
export default function TramDashes() {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    for (let i = 0; i < DASHES; i++) {
      const a = (i / DASHES) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * TRAM_R, 0.04, Math.sin(a) * TRAM_R * TRAM_SQUASH);
      dummy.rotation.y = -Math.atan2(Math.cos(a) * TRAM_SQUASH, -Math.sin(a)); // long side along the track
      dummy.updateMatrix();
      ref.current?.setMatrixAt(i, dummy.matrix);
    }
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, DASHES]} frustumCulled={false}>
      <boxGeometry args={[0.28, 0.01, 0.04]} />
      <meshBasicMaterial color={PALETTE.ice} toneMapped={false} />
    </instancedMesh>
  );
}
