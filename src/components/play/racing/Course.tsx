"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { DoubleSide, Euler, InstancedMesh, Matrix4, Path, Quaternion, Shape, ShapeGeometry, Vector3, type Mesh } from "three";
import { A, B, HI, LO } from "./track";

const N = 16;
const SCALE = 0.17;

function ring(k: number, steps = 48) {
  return Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2;
    return [Math.sin(t) * A * k, Math.cos(t) * B * k] as const;
  });
}

// One InstancedMesh per mesh of the tire-stack model, so the whole fence costs a few draw calls.
function TireFence() {
  const { scene } = useGLTF("/models/tire-stack.glb");
  const meshes = useMemo(() => {
    scene.updateMatrixWorld(true);
    const out: Mesh[] = [];
    scene.traverse((o) => (o as Mesh).isMesh && out.push(o as Mesh));
    return out;
  }, [scene]);
  const refs = useRef<(InstancedMesh | null)[]>([]);
  useLayoutEffect(() => {
    const place = new Matrix4();
    const q = new Quaternion();
    const e = new Euler();
    const sc = new Vector3(SCALE, SCALE, SCALE);
    const m = new Matrix4();
    meshes.forEach((mesh, mi) => {
      const inst = refs.current[mi];
      if (!inst) return;
      let n = 0;
      [HI + 0.04, LO - 0.04].forEach((k, row) => {
        for (let i = 0; i < N; i++) {
          const t = ((i + row * 0.5) / N) * Math.PI * 2;
          q.setFromEuler(e.set(0, -t, 0));
          place.compose(new Vector3(Math.sin(t) * A * k, 0.2, Math.cos(t) * B * k), q, sc);
          m.multiplyMatrices(place, mesh.matrixWorld);
          inst.setMatrixAt(n++, m);
        }
      });
      inst.instanceMatrix.needsUpdate = true;
    });
  }, [meshes]);
  return (
    <>
      {meshes.map((mesh, i) => (
        <instancedMesh key={mesh.uuid} ref={(r) => void (refs.current[i] = r)} args={[mesh.geometry, mesh.material, N * 2]} frustumCulled={false} />
      ))}
    </>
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
