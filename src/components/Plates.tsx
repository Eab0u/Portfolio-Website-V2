"use client";

import { useLayoutEffect, useRef } from "react";
import { Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { STALLS, STALL_SCALE } from "@/lib/stalls";

const PLATE_X = [-0.17, 0, 0.17]; // along the counter, in stall units
const COUNTER_Z = 0.1; // near the counter's front lip
const COUNTER_TOP = 0.2;
const LEAN = 1; // radians the plates tip up toward the camera, so they show from the front

// Six flat offWhite octagon plates, three on each market counter, in one instanced mesh.
// They lean toward the front like display plates (the camera sees the counters from below) and follow the island bob.
export default function Plates() {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    let i = 0;
    for (const { position, rotY } of STALLS) {
      const [c, s] = [Math.cos(rotY), Math.sin(rotY)];
      for (const x of PLATE_X) {
        // Rotate the counter offset by the stall's yaw, then scale it into island units.
        dummy.position.set(position[0] + (x * c + COUNTER_Z * s) * STALL_SCALE, position[1] + COUNTER_TOP * STALL_SCALE, position[2] + (COUNTER_Z * c - x * s) * STALL_SCALE);
        dummy.rotation.set(LEAN, rotY, 0, "YXZ");
        dummy.updateMatrix();
        ref.current?.setMatrixAt(i++, dummy.matrix);
      }
    }
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, STALLS.length * PLATE_X.length]} frustumCulled={false}>
      <cylinderGeometry args={[0.05, 0.045, 0.008, 8]} />
      <meshStandardMaterial color={PALETTE.offWhite} emissive={PALETTE.offWhite} emissiveIntensity={0.15} flatShading />
    </instancedMesh>
  );
}
