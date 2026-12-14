// Rim props in deliberate groves: a big cream boulder on the lip with a lilac rock beside it, then
// either a crystal cluster (crystals.mjs) or a trio of glowing-dot mushrooms, ringed by tufts and
// flowers. Tufts also line the foot of the lip between the groves.
import * as THREE from "three";
import { STONE, LILAC, CAP, STEM, SUN, VIOLET as VIOLETR, CRYSTAL } from "./palette.mjs";
import { crystal } from "./crystals.mjs";
import { S, V, rnd, rr } from "./shared.mjs";
import { flower } from "./flora.mjs";

// Faceted rock: a jittered icosahedron squashed by sy, sunk into whatever it sits on.
export function rock(soup, c, s, sy, set, detail = 0) {
  const g = new THREE.IcosahedronGeometry(s, detail), p = g.attributes.position, jit = new Map(), pts = [];
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    if (!jit.has(key)) jit.set(key, rr(0.84, 1.12));
    pts.push(V(p.getX(i), p.getY(i) * sy, p.getZ(i)).multiplyScalar(jit.get(key)).add(c));
  }
  for (let i = 0; i < pts.length; i += 3) soup.lit(pts[i], pts[i + 1], pts[i + 2], set, V().subVectors(pts[i], c));
}

// Grass tuft: n blades, each a thin three-sided pyramid leaning out, from one of the variant's tuft sets.
export function tuft(x, z, h, n = 4) {
  const rot = rnd() * 6, sets = S.tufts;
  for (let k = 0; k < n; k++) {
    const la = rot + k * (6.283 / n), hh = h * (k % 2 ? 0.75 : 1), r = 0.035 + h * 0.06;
    const b = V(x + Math.cos(la) * 0.03, -0.01, z + Math.sin(la) * 0.03);
    const tip = V(b.x + Math.cos(la) * hh * 0.42, hh, b.z + Math.sin(la) * hh * 0.42), ro = rnd() * 6;
    const pts = [0, 1, 2].map((i) => V(b.x + Math.cos(ro + i * 2.09) * r, b.y, b.z + Math.sin(ro + i * 2.09) * r));
    const set = sets[(k + Math.floor(rot)) % 3];
    for (let i = 0; i < 3; i++) S.top.lit(pts[i], pts[(i + 1) % 3], tip, set, V().subVectors(pts[i], b).add(V(0, 0.15, 0)));
  }
}

// Mushroom: cream stem, faceted coral cap, three glowing sun dots on the cap.
export function mushroom(x, z, s) {
  const y = -0.01, top = y + s * 1.5, stem = [], cap = [], rot = rnd() * 6;
  for (let i = 0; i < 6; i++) {
    const t = rot + (i / 6) * Math.PI * 2;
    stem.push([V(x + Math.cos(t) * s * 0.3, y, z + Math.sin(t) * s * 0.3), V(x + Math.cos(t) * s * 0.22, top, z + Math.sin(t) * s * 0.22)]);
    cap.push(V(x + Math.cos(t) * s, top - s * 0.08, z + Math.sin(t) * s));
  }
  const c = V(x, top, z), peak = V(x, top + s * 0.72, z), under = V(x, top - s * 0.2, z);
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6, out = V().subVectors(cap[i], c);
    S.flora.lit(stem[i][0], stem[j][0], stem[j][1], STEM, out); S.flora.lit(stem[i][0], stem[j][1], stem[i][1], STEM, out);
    S.flora.lit(cap[i], cap[j], peak, CAP, out.clone().setY(0.6));
    S.flora.tri(cap[i], cap[j], under, STEM[1], V(0, -1, 0));
  }
  for (let k = 0; k < 3; k++) {
    const t = rot + k * 2.1 + 0.5, d = V(Math.cos(t) * s * 0.55, s * 0.34, Math.sin(t) * s * 0.55).add(c), e = s * 0.17;
    const a = V(d.x - e, d.y, d.z), b = V(d.x + e, d.y, d.z - e), q = V(d.x + e * 0.2, d.y, d.z + e), p = V(d.x, d.y + e * 1.3, d.z);
    S.lamp.tri(a, b, p, SUN, V(0, 1, 0)); S.lamp.tri(b, q, p, SUN, V(0, 1, 0)); S.lamp.tri(q, a, p, SUN, V(0, 1, 0));
  }
}

const polar = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
export function buildGroves() {
  for (const g of S.groves) {
    const [bx, bz] = polar(g.a, 6.98);
    rock(S.rim, V(bx, 0.22, bz), rr(0.4, 0.46), 0.78, STONE, 1);
    const [lx, lz] = polar(g.a - 0.085, 6.88);
    rock(S.rock, V(lx, 0.12, lz), rr(0.2, 0.25), 0.8, LILAC);
    const [px, pz] = polar(g.a + 0.16, 7.02);
    rock(S.rim, V(px, 0.2, pz), 0.13, 0.7, STONE);
    if (g.kind === "mush") [[-0.1, 6.55, 0.2], [-0.04, 6.38, 0.14], [-0.15, 6.32, 0.11]].forEach(([da, r, s]) => mushroom(...polar(g.a + da, r), s));
    [[0.1, 6.6, 0.3], [-0.16, 6.62, 0.24], [0.05, 6.35, 0.2], [0.2, 6.5, 0.26]].forEach(([da, r, h]) => tuft(...polar(g.a + da, r), h, 4));
    [[0.0, 6.2], [0.08, 6.08], [-0.07, 6.12], [0.15, 6.25], [-0.12, 6.4]].forEach(([da, r], k) => flower(...polar(g.a + da, r), k));
  }
  // Lilac rocks half sunk into the strata wall, between the wall crystals.
  [0.7, 2.2, 3.1, 4.9, 5.4].forEach((a) => rock(S.rock, V(Math.cos(a) * 7.18, -0.62 - (a % 1) * 0.2, Math.sin(a) * 7.18), rr(0.16, 0.24), 0.85, LILAC));
  // Two violet chunks hanging under the upper bulge, into the pinch, each with a glowing point below.
  [[1.0, 5.75], [4.0, 5.65]].forEach(([a, r]) => {
    const c = V(Math.cos(a) * r, -3.5, Math.sin(a) * r);
    rock(S.rock, c, 0.42, 1.25, VIOLETR, 0);
    crystal(S.glow, c.clone().add(V(0, -0.35, 0)), V(0, -1, 0), 0.07, 0.45, CRYSTAL, 0.12);
  });
  // Small floating rock shards just off the rim at different heights, each with a glowing point.
  [[0.15, 8.3, -0.9, 0.6], [2.75, 8.4, -2.4, 0.5], [4.3, 8.15, -1.6, 0.42]].forEach(([a, r, y, s2]) => {
    const c = V(Math.cos(a) * r, y, Math.sin(a) * r);
    rock(S.rock, c, s2, 1.5, VIOLETR, 0);
    crystal(S.glow, c.clone().add(V(0, s2 * 0.9, 0)), V(Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3), s2 * 0.25, s2 * 1.5, CRYSTAL, s2 * 0.4);
    rock(S.earth, c.clone().add(V(0, -s2 * 1.05, 0)), s2 * 0.45, 1.4, CAP, 0);
  });
  // Tufts along the foot of the lip, skipping the groves.
  for (let k = 0; k < 40; k++) {
    const a = (k / 40) * Math.PI * 2 + rr(-0.04, 0.04);
    if (S.groves.some((g) => Math.abs(Math.atan2(Math.sin(a - g.a), Math.cos(a - g.a))) < 0.22)) continue;
    tuft(...polar(a, rr(6.6, 6.72)), rr(0.16, 0.26), 3);
  }
}
