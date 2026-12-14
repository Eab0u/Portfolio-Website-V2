// Arena-island helpers: per-variant state (soups, color sets), layout constants, smooth noise, the rim
// rings and ring bridging. Randomness, vectors and the triangle soup come from tools/models/lib/.
import { setSeed, rnd, rr } from "../lib/rng.mjs";
import { V, SUN, nrm, Soup } from "../lib/soup.mjs";
import { VARIANTS, groundSets, lipSet, tuftSets, VLEDGE, LEDGE, SANDB, ICET, EARTH, EARTH2, STONE, LILAC, set3, C, P, mix } from "./palette.mjs";
export { rnd, rr, V, SUN, nrm };

// Units: 1 = about a meter (the avatar is about 1 tall). Walkable disc r <= 6.5 at y = 0, grass to R_GRASS,
// a chunky lip ring out to R_RIM. The central CLEAR disc stays calm for game props.
export const R_WALK = 6.5, R_GRASS = 6.72, R_RIM = 7.2, CLEAR = 4.5, NL = 96, UP = V(0, 1, 0);
export const S = {};

// Fresh soups, color sets and layout for one variant. The seed is reset, so geometry is identical for all.
export function reset(name) {
  const v = VARIANTS[name];
  if (!v) throw new Error(`unknown variant ${name}; use ${Object.keys(VARIANTS).join(", ")}`);
  setSeed(20261213);
  S.v = v; S.name = name;
  S.ground = groundSets(v); S.lip = lipSet(v); S.tufts = tuftSets(v); S.stud = v.stud.map((h) => C(h));
  S.ph = Array.from({ length: 8 }, () => rr(0, Math.PI * 2));
  const hiMap = new Map([[VLEDGE, LEDGE], [ICET, mix(P.ice, P.white, 0.3)], [EARTH, EARTH[0]], [EARTH2, EARTH2[0]],
    [STONE, mix(P.sand, P.white, 0.6)], [SANDB, mix(P.sand, P.white, 0.5)], [LILAC, set3(mix(P.violet, P.white, 0.45))[0]]]);
  for (const k of ["top", "rim", "earth", "ice", "rock", "flora", "glow", "studs", "lamp"]) S[k] = new Soup(hiMap);
  // Six rim groves on a 60 degree rhythm (crystal and mushroom kinds alternate); studs fill the gaps.
  S.groves = Array.from({ length: 6 }, (_, k) => ({ a: k * (Math.PI / 3) + 0.42 + rr(-0.06, 0.06), kind: k % 2 ? "mush" : "crystal" }));
  // Ground patches in the outer ring: meadow, moss and clover in turn, plus two faint ones in the middle.
  S.patches = Array.from({ length: 10 }, (_, k) => {
    const a = k * 0.628 + 0.2 + rr(-0.12, 0.12), r = rr(5.0, 5.9);
    return { x: Math.cos(a) * r, z: Math.sin(a) * r, s: rr(0.95, 1.4), kind: ["meadow", "moss", "clover"][k % 3] };
  });
  S.patches.push({ x: 1.6, z: -1.2, s: 1.5, kind: "faint" }, { x: -1.8, z: 1.4, s: 1.3, kind: "faint" });
  S.ao = []; // dark grass under rim props: { x, z, r }
  return v;
}

// Smooth noise in about -1..1 from rotated sines (phases from the seed).
export function noise(x, z, f = 1) {
  const p = S.ph;
  return (Math.sin(f * (x * 0.83 + z * 0.55) + p[0]) * 0.5 + Math.sin(f * (x * -0.41 + z * 1.13) * 1.7 + p[1]) * 0.3
    + Math.sin(f * (x * 1.31 - z * 0.27) * 2.9 + p[2]) * 0.2);
}
// Patch kind and strength at (x, z): blobs with noisy edges.
export function patchAt(x, z) {
  let best = null, bw = 0;
  for (const q of S.patches) {
    const d = Math.hypot(x - q.x, z - q.z) / q.s + 0.22 * noise(x * 2.1, z * 2.1);
    const w = 1 - d;
    if (w > bw) { bw = w; best = q; }
  }
  return bw > 0 ? best : null;
}

// Ring of NL points at radius r and height y (number or fn(i)), on the shared jittered lip angles.
export const ANG = [];
export const lipRing = (r, y, wob = 0) => ANG.map((a, i) => {
  const rr2 = r * (1 + wob * Math.sin(a * 3 + S.ph[3]) * 0.5 + wob * Math.sin(a * 7 + S.ph[4]) * 0.3);
  return V(Math.cos(a) * rr2, typeof y === "function" ? y(i) : y, Math.sin(a) * rr2);
});
// Body ring with its own cached jitter (n points), for the violet tiers.
const jit = {};
export function bodyRing(key, n, r, y, wob = 0.05) {
  const J = (jit[`${key}:${n}`] ??= Array.from({ length: n }, () => [rr(-0.22, 0.22), rr(-1, 1), rr(-1, 1)]));
  return J.map(([ja, jr, jy], i) => {
    const a = ((i + ja) / n) * Math.PI * 2 + 0.05, R = r * (1 + 0.035 * Math.sin(3 * a + S.ph[5]) + jr * wob);
    return V(Math.cos(a) * R, y + jy * 0.05, Math.sin(a) * R);
  });
}
export const resetJitter = () => { for (const k of Object.keys(jit)) delete jit[k]; ANG.length = 0; };

export const radialOut = (p) => V(p.x, -0.25, p.z);
// Bridge ring a to ring b (a.length a multiple of b.length) with lit faces; pick(j) may swap the set per column.
// soup may be a function of the column j (so one band can switch mesh per column).
export function bridge(soup, a, b, set, pick = () => set, outFn = radialOut) {
  const step = a.length / b.length;
  for (let j = 0; j < b.length; j++) {
    const j1 = (j + 1) % b.length, s = pick(j), sp = typeof soup === "function" ? soup(j) : soup;
    const face = (p, q, r) => sp.lit(p, q, r, s, outFn(V().addVectors(p, q).add(r).divideScalar(3)));
    for (let k = 0; k < step; k++) face(a[j * step + k], a[(j * step + k + 1) % a.length], b[j]);
    face(a[(j1 * step) % a.length], b[j1], b[j]);
  }
}
// For near-flat tops: step by how far the facet tilts toward (0) or away from (2) the sun.
export function tilt(n, k = 0.03) { const d = n.dot(SUN) - SUN.y; return d > k ? 0 : d > -k ? 1 : 2; }
