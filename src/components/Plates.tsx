"use client";

import { useLayoutEffect, useRef } from "react";
import { Object3D, Vector3, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import { STALLS, STALL_SCALE } from "@/lib/stalls";

const PLATE_X = [-0.17, 0, 0.17]; // along the counter, in stall units
const COUNTER_Z = 0.1; // near the counter's front lip
const COUNTER_TOP = 0.2;
const DUMPLINGS = [0, 2, 3, 5]; // plate indexes that carry a dumpling (4 of 6)
const LEAN = 1; // radians the plates tip up toward the camera, so they show from the front

// Six flat offWhite octagon plates, three on each market counter, in one instanced mesh, with a sun cone dumpling on four of them.
// They lean toward the front like display plates (the camera sees the counters from below) and follow the island bob.
export default function Plates() {
  const ref = useRef<InstancedMesh>(null);
  const food = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    const up = new Vector3();
    let i = 0;
    for (const { position, rotY } of STALLS) {
      const [c, s] = [Math.cos(rotY), Math.sin(rotY)];
      for (const x of PLATE_X) {
        // Rotate the counter offset by the stall's yaw, then scale it into island units.
        dummy.position.set(
          position[0] + (x * c + COUNTER_Z * s) * STALL_SCALE,
          position[1] + COUNTER_TOP * STALL_SCALE,
          position[2] + (COUNTER_Z * c - x * s) * STALL_SCALE,
        );
        dummy.rotation.set(LEAN, rotY, 0, "YXZ");
        dummy.updateMatrix();
        ref.current?.setMatrixAt(i, dummy.matrix);
        const slot = DUMPLINGS.indexOf(i++);
        if (slot >= 0) {
          // A dumpling stands on the plate face, along the plate's normal.
          dummy.position.add(
            up.set(0, 0.03, 0).applyQuaternion(dummy.quaternion),
          );
          dummy.updateMatrix();
          food.current?.setMatrixAt(slot, dummy.matrix);
        }
      }
    }
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
    if (food.current) food.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <>
      <instancedMesh
        ref={ref}
        args={[undefined, undefined, STALLS.length * PLATE_X.length]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.05, 0.045, 0.008, 8]} />
        <meshStandardMaterial
          color={PALETTE.offWhite}
          emissive={PALETTE.offWhite}
          emissiveIntensity={0.15}
          flatShading
        />
      </instancedMesh>
      <instancedMesh
        ref={food}
        args={[undefined, undefined, DUMPLINGS.length]}
        frustumCulled={false}
      >
        <coneGeometry args={[0.032, 0.05, 6]} />
        <meshStandardMaterial
          color={PALETTE.sun}
          emissive={PALETTE.sun}
          emissiveIntensity={0.3}
          flatShading
        />
      </instancedMesh>
    </>
  );
}
