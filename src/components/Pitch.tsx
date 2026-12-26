"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Color, Object3D, type InstancedMesh } from "three";
import { PALETTE } from "@/lib/palette";
import PitchBall from "./PitchBall";
import PitchConfetti from "./PitchConfetti";
import PitchCrowd from "./PitchCrowd";
import PitchGoals from "./PitchGoals";
import PitchFlags from "./PitchFlags";
import PitchLights from "./PitchLights";
import PitchScore from "./PitchScore";
import PitchStand from "./PitchStand";

const W = 0.4; // pitch length (x)
const D = 0.26; // pitch depth (z)
const T = 0.006; // line thickness
const STRIPES = 5;
const LIGHT = new Color(PALETTE.grass).lerp(new Color(PALETTE.mint), 0.35);
const dummy = new Object3D();

function place(mesh: InstancedMesh, boxes: [number, number, number, number][], y: number, h: number) {
  boxes.forEach(([x, z, sx, sz], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, h, sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
}

// A flat grass pitch on the football island: 5 lighter mowing stripes (one instanced mesh) and offWhite
// outline plus halfway line boxes (one more), a center circle ring and spot. Static, so it shares the island bob and needs no motion rule.
export default function Pitch() {
  const stripes = useRef<InstancedMesh>(null);
  const lines = useRef<InstancedMesh>(null);
  const [goals, setGoals] = useState(0);
  useLayoutEffect(() => {
    const sw = W / (STRIPES * 2);
    if (stripes.current) place(stripes.current, Array.from({ length: STRIPES }, (_, i) => [-W / 2 + sw * (2 * i + 1.5), 0, sw, D] as [number, number, number, number]), 0.0065, 0.003);
    if (lines.current) place(lines.current, [[0, -D / 2, W, T], [0, D / 2, W, T], [-W / 2, 0, T, D], [W / 2, 0, T, D], [0, 0, T, D]], 0.0075, 0.003);
  }, []);
  return (
    <group position={[0.05, 0.115, 0.1]} rotation={[0, 0.35, 0.05]}>
      <mesh>
        <boxGeometry args={[W, 0.012, D]} />
        <meshStandardMaterial color={PALETTE.grass} flatShading />
      </mesh>
      <instancedMesh ref={stripes} args={[undefined, undefined, STRIPES]}>
        <boxGeometry />
        <meshStandardMaterial color={LIGHT} flatShading />
      </instancedMesh>
      <instancedMesh ref={lines} args={[undefined, undefined, 5]}>
        <boxGeometry />
        <meshStandardMaterial color={PALETTE.offWhite} flatShading />
      </instancedMesh>
      <PitchFlags w={W} d={D} />
      <PitchBall w={W} onKick={() => setGoals((n) => n + 1)} />
      <PitchScore goals={goals} />
      <PitchConfetti w={W} goals={goals} />
      <PitchGoals w={W} />
      <PitchLights w={W} d={D} />
      <PitchCrowd w={W} d={D} />
      <PitchStand d={D} />
      <group rotation-x={-Math.PI / 2} position-y={0.0095}>
        <mesh>
          <ringGeometry args={[0.046, 0.052, 24]} />
          <meshStandardMaterial color={PALETTE.offWhite} flatShading />
        </mesh>
        <mesh>
          <circleGeometry args={[0.01, 8]} />
          <meshStandardMaterial color={PALETTE.offWhite} flatShading />
        </mesh>
      </group>
    </group>
  );
}
