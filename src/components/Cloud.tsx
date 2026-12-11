"use client";

import { BufferAttribute, Color, CylinderGeometry, IcosahedronGeometry, Matrix4, MeshStandardMaterial, Quaternion, Vector3, type BufferGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PALETTE } from "@/lib/palette";

// Puffs: x, radius, value step (0 light, 1 mid, 2 shade). Each sits on the base plane (center y = 0.8 * radius).
const PUFFS: [number, number, number][] = [
  [0.1, 0.55, 0],
  [-0.62, 0.38, 1],
  [0.72, 0.33, 1],
  [-0.2, 0.28, 2],
  [1.02, 0.14, 0],
];
const GLOW = [0.45, 0.25, 0.2]; // the old per-step emissive, folded into the vertex colors (brighter by about GLOW * 1.6)

// One shared material (colors live in the vertices) and one merged geometry per dim, so every cloud is a single draw call.
const MATERIAL = new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9 });
const GEOMETRIES = new Map<number, BufferGeometry>();

function part(geo: BufferGeometry, [x, y, z]: number[], [sx, sy, sz]: number[], color: Color) {
  const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(new Matrix4().compose(new Vector3(x, y, z), new Quaternion(), new Vector3(sx, sy, sz)));
  const rgb = Array.from({ length: g.attributes.position.count }, () => [color.r, color.g, color.b]).flat();
  return g.setAttribute("color", new BufferAttribute(new Float32Array(rgb), 3));
}

function geometryFor(dim: number) {
  let geo = GEOMETRIES.get(dim);
  if (!geo) {
    const colors = [
      new Color(PALETTE.sand).lerp(new Color(PALETTE.garnet), 0.2), // lit sand-rose
      new Color(PALETTE.violet).lerp(new Color(PALETTE.navy), 0.35).lerp(new Color(PALETTE.garnet), 0.15), // mid violet-rose
      new Color(PALETTE.violet).lerp(new Color(PALETTE.navy), 0.8), // dark indigo
    ].map((c, i) => c.lerp(new Color(PALETTE.navy).lerp(new Color(PALETTE.violet), 0.5), dim).multiplyScalar(1 + GLOW[i] * 1.6));
    const puff = new IcosahedronGeometry(1, 1);
    const parts = PUFFS.map(([x, r, step], i) => part(puff, [x, r * 0.8, (i % 3) * 0.1 - 0.1], [r, r * 0.8, r], colors[step]));
    parts.push(part(new CylinderGeometry(1, 0.85, 1, 9), [0, 0, 0], [1.25, 0.07, 0.55], colors[2]));
    geo = mergeGeometries(parts)!;
    GEOMETRIES.set(dim, geo);
  }
  return geo;
}

// One cloud: clustered flat-shaded puffs on a flat base, in off-white, ice and violet value steps, merged into one mesh.
export default function Cloud({ position = [0, 0, 0], scale = 1, dim = 0 }: { position?: [number, number, number]; scale?: number; dim?: number }) {
  return <mesh position={position} scale={scale} geometry={geometryFor(dim)} material={MATERIAL} />;
}
