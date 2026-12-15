"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Color, DoubleSide, InstancedMesh, Matrix4, Path, Shape, ShapeGeometry, TorusGeometry } from "three";
import { A, B, HI, LO } from "./track";

const N = 16;

function ring(k: number, steps = 48) {
  return Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2;
    return [Math.sin(t) * A * k, Math.cos(t) * B * k] as const;
  });
}

// A fence of tire stacks along both edges: one InstancedMesh of cheap tori (three per stack), so it is one draw call and a few thousand triangles.
// (The detailed tire-stack model was 4.5k triangles each, 145k for the fence, which stalled phones.)
function TireFence() {
  const ref = useRef<InstancedMesh>(null);
  const geo = useMemo(() => new TorusGeometry(0.1, 0.045, 5, 8).rotateX(Math.PI / 2), []);
  useEffect(() => () => geo.dispose(), [geo]);
  useLayoutEffect(() => {
    const inst = ref.current;
    if (!inst) return;
    const m = new Matrix4();
    const c = new Color();
    let n = 0;
    [HI + 0.04, LO - 0.04].forEach((k, row) => {
      for (let i = 0; i < N; i++) {
        const t = ((i + row * 0.5) / N) * Math.PI * 2;
        const red = (i + row) % 2 === 0;
        for (let h = 0; h < 3; h++) {
          m.makeTranslation(Math.sin(t) * A * k, 0.06 + h * 0.08, Math.cos(t) * B * k);
          inst.setMatrixAt(n, m);
          inst.setColorAt(n++, c.set(red ? "#d94f4f" : "#f4f1ea"));
        }
      }
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[geo, undefined, N * 2 * 3]} frustumCulled={false}>
      <meshStandardMaterial flatShading />
    </instancedMesh>
  );
}

// The asphalt ring, a white start line, and a fence of tire stacks along both edges.
export default function Course() {
  const geo = useMemo(() => {
    const outer = new Shape();
    ring(HI).forEach(([x, y], i) => (i ? outer.lineTo(x, -y) : outer.moveTo(x, -y)));
    const hole = new Path();
    ring(LO).forEach(([x, y], i) => (i ? hole.lineTo(x, -y) : hole.moveTo(x, -y)));
    outer.holes.push(hole);
    return new ShapeGeometry(outer);
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <group>
      <mesh geometry={geo} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <meshStandardMaterial color="#3b2f6b" flatShading side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0.045, B]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.28, (HI - LO) * B + 0.1]} />
        <meshStandardMaterial color="#f4f1ea" emissive="#f4f1ea" emissiveIntensity={0.35} />
      </mesh>
      <TireFence />
    </group>
  );
}
