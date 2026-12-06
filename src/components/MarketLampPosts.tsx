"use client";

import { useEffect, useMemo } from "react";
import { CylinderGeometry, MeshStandardMaterial, OctahedronGeometry } from "three";
import { PALETTE } from "@/lib/palette";

const SPOTS: [number, number, number][] = [
  [-0.7, 0.14, 0.3],
  [0.62, 0.14, 0.22],
];
const POST_H = 0.3;

// Two thin night posts with a small sun octahedron on top, at the market island's edge.
// Shared geometry and materials, no light of their own, so the lanterns stay the glow source.
export default function MarketLampPosts() {
  const post = useMemo(() => new CylinderGeometry(0.014, 0.02, POST_H, 5), []);
  const lamp = useMemo(() => new OctahedronGeometry(0.055), []);
  const postMat = useMemo(() => new MeshStandardMaterial({ color: PALETTE.night, flatShading: true }), []);
  const lampMat = useMemo(
    () => new MeshStandardMaterial({ color: PALETTE.sun, emissive: PALETTE.sun, emissiveIntensity: 1.2, flatShading: true }),
    [],
  );
  useEffect(
    () => () => {
      post.dispose();
      lamp.dispose();
      postMat.dispose();
      lampMat.dispose();
    },
    [post, lamp, postMat, lampMat],
  );
  return (
    <>
      {SPOTS.map((p) => (
        <group key={`${p[0]}`} position={p}>
          <mesh geometry={post} material={postMat} position={[0, POST_H / 2, 0]} />
          <mesh geometry={lamp} material={lampMat} position={[0, POST_H + 0.04, 0]} />
        </group>
      ))}
    </>
  );
}
