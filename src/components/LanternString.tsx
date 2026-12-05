"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { InstancedMesh, MeshStandardMaterial, Object3D, Quaternion, Vector3 } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";

const COUNT = 7;
const REST = 1.2; // steady emissive intensity, and the reduced motion value
const GLOW_MID = 1.1; // the breathing runs 0.8 to 1.4
const GLOW_AMP = 0.3;
const GLOW_PERIOD = 3; // seconds
const FROM = new Vector3(-0.4, 0.37, 0.14);
const TO = new Vector3(0.38, 0.37, 0.02);

// Seven small sun lanterns hung on a thin offWhite line between the two stalls.
// One instanced mesh; they sway and glow slowly, and stay still (intensity REST) under reduced motion.
export default function LanternString() {
  const ref = useRef<InstancedMesh>(null);
  const glow = useRef<MeshStandardMaterial>(null);
  const reduced = useReducedMotion();
  const dummyRef = useRef<Object3D | null>(null);
  const line = useMemo(() => {
    const dir = TO.clone().sub(FROM);
    const q = new Quaternion().setFromUnitVectors(new Vector3(1, 0, 0), dir.clone().normalize());
    return { len: dir.length(), mid: FROM.clone().lerp(TO, 0.5), q };
  }, []);
  const place = (time: number) => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = (dummyRef.current ??= new Object3D());
    for (let i = 0; i < COUNT; i++) {
      const t = (i + 1) / (COUNT + 1);
      dummy.position.lerpVectors(FROM, TO, t);
      dummy.position.y -= 0.03;
      dummy.rotation.set(0, time * 0.6 + i, Math.sin(time * 1.1 + i) * 0.12);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    place(0);
    if (reduced && glow.current) glow.current.emissiveIntensity = REST;
  }, [reduced]);
  useFrame((state) => {
    if (reduced) return;
    place(state.clock.elapsedTime);
    if (glow.current) glow.current.emissiveIntensity = GLOW_MID + Math.sin((state.clock.elapsedTime * Math.PI * 2) / GLOW_PERIOD) * GLOW_AMP;
  });
  return (
    <group>
      <mesh position={line.mid} quaternion={line.q}>
        <boxGeometry args={[line.len, 0.004, 0.004]} />
        <meshStandardMaterial color={PALETTE.offWhite} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, COUNT]}>
        <octahedronGeometry args={[0.028]} />
        <meshStandardMaterial ref={glow} color={PALETTE.sun} emissive={PALETTE.sun} emissiveIntensity={REST} flatShading />
      </instancedMesh>
    </group>
  );
}
