// Glowing crystals: hexagonal prisms with a point (the hub island's shape), mint root to ice point.
// Rim studs ring the lip between the groves, clusters stand in the crystal groves, and small clusters
// grow out of the violet ledges underneath.
import * as THREE from "three";
import { CRYSTAL } from "./palette.mjs";
import { S, V, UP, rr } from "./shared.mjs";
import { bodyR, leanX, LENS_ANGLES } from "./underside.mjs";

// One crystal from base along dir; colors [root, mid, point].
export function crystal(soup, base, dir, r, h, cols = CRYSTAL, sink = 0.1) {
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize());
  const at = (x, y, z) => V(x, y, z).applyQuaternion(q).add(base), lo = [], hi = [], rot = rr(0, 1);
  for (let i = 0; i < 6; i++) {
    const a = ((i + rot) / 6) * Math.PI * 2;
    lo.push(at(Math.cos(a) * r, -sink, Math.sin(a) * r)); hi.push(at(Math.cos(a) * r * 0.92, h * 0.68, Math.sin(a) * r * 0.92));
  }
  const tip = at(0, h, 0), axis = at(0, h * 0.4, 0);
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6, out = V().addVectors(lo[i], hi[j]).multiplyScalar(0.5).sub(axis);
    soup.tri(lo[i], lo[j], hi[j], cols[i % 2 ? 0 : 1], out); soup.tri(lo[i], hi[j], hi[i], cols[i % 2 ? 0 : 1], out);
    soup.tri(hi[i], hi[j], tip, cols[2], V().addVectors(hi[i], hi[j]).add(tip).divideScalar(3).sub(axis));
  }
}
// A main crystal with two or three smaller ones leaning away from it.
export function cluster(soup, base, dir, s, cols = CRYSTAL) {
  const d = dir.clone().normalize(), side = V().crossVectors(d, V(0.3, 0.2, 1)).normalize(), side2 = V().crossVectors(d, side);
  crystal(soup, base, d, 0.1 * s, 0.75 * s, cols);
  [[side, 0.55, 0.07, 0.5], [side.clone().negate(), 0.5, 0.06, 0.4], [side2, 0.45, 0.055, 0.34]].forEach(([o, lean, r, h]) =>
    crystal(soup, base.clone().addScaledVector(o, 0.09 * s), d.clone().addScaledVector(o, lean), r * s, h * s, cols));
}

export function buildCrystals(lipH) {
  // Rim studs: 24 slots on a 15 degree rhythm; every fourth slot is a grove, the rest get a stud.
  for (let k = 0; k < 24; k++) {
    if (k % 4 === 0) continue;
    const a = S.groves[0].a + (k * Math.PI) / 12, r = 6.96, base = V(Math.cos(a) * r, 0.13, Math.sin(a) * r);
    const out = V(Math.cos(a), 0, Math.sin(a));
    crystal(S.studs, base, UP.clone().addScaledVector(out, 0.18), 0.075, k % 2 ? 0.34 : 0.26, S.stud, 0.1);
    crystal(S.studs, base.clone().addScaledVector(out, -0.09).add(V(0, 0, 0)), UP.clone().addScaledVector(out, -0.35), 0.045, 0.16, S.stud, 0.08);
  }
  // Small glowing sprouts in the grass just inside the lip, so glow reads all along the rim in play view.
  for (let k = 0; k < 18; k++) {
    const a = S.groves[0].a + (k + 0.5) * (Math.PI / 9) + rr(-0.05, 0.05), r = rr(6.45, 6.62), out = V(Math.cos(a), 0, Math.sin(a));
    crystal(S.glow, out.clone().multiplyScalar(r).setY(0), UP.clone().addScaledVector(out, rr(-0.3, 0.3)), 0.04, rr(0.14, 0.22), CRYSTAL, 0.05);
  }
  // Crystal groves: a big cluster on the lip, leaning out over the edge.
  for (const g of S.groves) if (g.kind === "crystal") {
    const out = V(Math.cos(g.a + 0.1), 0, Math.sin(g.a + 0.1)), base = out.clone().multiplyScalar(6.98).setY(0.14);
    cluster(S.glow, base, UP.clone().addScaledVector(out, 0.22), 1.9);
  }
  // Underside: focal clusters set into the taper (out and a little up), clusters under the orange
  // chunks (out and down), mint clusters growing from the earth wall, a big one by the tip, and two big
  // hanging clusters under the upper body.
  const at = (a, y, k = 0.99) => V(Math.cos(a) * bodyR(y) * k + leanX(y), y, Math.sin(a) * bodyR(y) * k);
  [[1.9, -2.6], [4.4, -2.9], [0.9, -4.3], [3.3, -4.5], [5.6, -6.9], [2.4, -7.3]].forEach(([a, y]) =>
    cluster(S.glow, at(a, y), V(Math.cos(a), 0.25, Math.sin(a)), 1.7));
  [0.4, 2.5, 4.6].forEach((a) => cluster(S.glow, at(a, -6.2, 1.0), V(Math.cos(a), -0.6, Math.sin(a)), 1.25));
  [1.3, 3.75, 5.9].forEach((a) => {
    const out = V(Math.cos(a), 0, Math.sin(a));
    cluster(S.glow, out.clone().multiplyScalar(7.12).setY(-0.68), out.clone().add(V(0, 0.35, 0)), 0.7);
  });
  cluster(S.glow, V(0.55 + leanX(-9.3), -9.3, -0.45), V(0.9, -0.5, -0.5), 1.7);
  [2.0, 5.2].forEach((a) => cluster(S.glow, at(a, -3.3, 0.94), V(Math.cos(a) * 0.35, -1, Math.sin(a) * 0.35), 1.9));
  // Two body panels facing the quiet side get crystals in two sizes.
  [[2.6, -3.0, 1.35], [2.85, -4.5, 0.8], [3.3, -2.5, 0.7], [4.0, -3.4, 1.3], [4.35, -5.0, 0.8], [3.75, -2.3, 0.65], [2.2, -3.9, 1.25], [4.6, -3.0, 1.15], [3.9, -6.2, 1.0], [4.05, -7.0, 1.05], [4.5, -6.4, 1.05]].forEach(([a, y, s2]) =>
    cluster(S.glow, at(a, y), V(Math.cos(a), 0.3, Math.sin(a)), s2));
  // A big cluster seated on each teal lens's fattest point, leaning out and down.
  LENS_ANGLES().forEach((a) => cluster(S.glow, V(Math.cos(a) * 7.22, -1.45, Math.sin(a) * 7.22), V(Math.cos(a), -0.5, Math.sin(a)), 1.3));
}
