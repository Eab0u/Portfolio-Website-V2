"use client";

import { useLayoutEffect, useRef } from "react";
import { Color, Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";

const SAND = new Color(PALETTE.sand);
const VIOLET = new Color(PALETTE.violet);
// [x, y, z, width, height, depth, tilt around z, color] in island space. The island top is at y 0 and its flat plateau is about 0.16 wide at 0.2 scale.
const BLOCKS = [
  [-0.09, 0.08, 0, 0.06, 0.16, 0.06, 0, SAND], // standing pillar
  [0.09, 0.05, 0, 0.06, 0.1, 0.06, 0, VIOLET], // broken pillar stump
  [-0.03, 0.18, 0, 0.17, 0.05, 0.06, 0.12, VIOLET], // lintel, one end dropped
  [0.08, 0.02, 0.07, 0.07, 0.04, 0.05, -0.5, SAND], // fallen block, tilted
] as const;

// A broken arch of four instanced blocks for the ring island at upper left. Procedural boxes, one draw call.
export default function RuinArch() {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new Object3D();
    BLOCKS.forEach(([x, y, z, w, h, d, tilt, color], i) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, tilt);
      dummy.scale.set(w, h, d);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, BLOCKS.length]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial flatShading emissive={PALETTE.violet} emissiveIntensity={0.08} />
    </instancedMesh>
  );
}
