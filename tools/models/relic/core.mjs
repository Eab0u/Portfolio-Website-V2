// The glowing core: a four-sided octahedron with chamfered edges and a raised table on each face,
// and a sunken three-facet cut with one hot side in every table. Mint above the waist, ice below.
// Also the tiny octahedron shard shape used for the drop, the studs and the ring's gap.
import { Quaternion } from "three";
import { V, core, frost, heart, shards, spark } from "./shared.mjs";
import { MINT_DEEP, MINT_PALE, BLUE_DEEP, BLUE_PALE, MINT, MINT_TABLE, ICE, ICE_DEEP, EDGE, HOT, HOT_ICE, CUT, CUT_ICE } from "./palette.mjs";

const R = 0.27, H = 0.395, TURN = 0.3;
const mean = (ps) => ps.reduce((s, p) => s.add(p), V()).divideScalar(ps.length);
// Top, bottom and four waist corners, turned by `a` around y.
const corners = (r, h, a) => [V(0, h, 0), V(0, -h, 0), ...[0, 1, 2, 3].map((i) => {
  const t = a + (i * Math.PI) / 2;
  return V(Math.cos(t) * r, 0, Math.sin(t) * r);
})];

export function buildCore() {
  const v = corners(R, H, TURN);
  const face = (pole, i) => {
    const ids = [pole, 2 + (i % 4), 2 + ((i + 1) % 4)], c = mean(ids.map((k) => v[k]));
    const n = V().subVectors(v[ids[1]], v[ids[0]]).cross(V().subVectors(v[ids[2]], v[ids[0]])).normalize();
    if (n.dot(c) < 0) n.negate();
    const rim = ids.map((k) => v[k].clone().lerp(c, 0.13)), table = ids.map((k) => v[k].clone().lerp(c, 0.44).addScaledVector(n, 0.024));
    const center = table.map((p) => p.clone().lerp(mean(table), 0.27));
    const [body, top, hot, flank, glow] = pole === 0 ? [MINT, MINT_TABLE, HOT, core, heart] : [ICE_DEEP, ICE, HOT_ICE, frost, frost];
    // The facet along the waist takes the deep set and one flank the pale set, so every face steps in value like a cut stone.
    const side = (k) => (k === 1 ? (pole === 0 ? MINT_DEEP : BLUE_DEEP) : k === 0 ? (pole === 0 ? MINT_PALE : BLUE_PALE) : body);
    for (let k = 0; k < 3; k++) {
      const j = (k + 1) % 3;
      flank.lit(rim[k], rim[j], table[j], side(k), n); flank.lit(rim[k], table[j], table[k], side(k), n);
      glow.lit(table[k], table[j], center[j], top, n); glow.lit(table[k], center[j], center[k], top, n);
    }
    // A shallow three-sided cut sinks into each table: one blazing facet, one tinted, one deep.
    const tip = mean(center).lerp(center[2], 0.24).addScaledVector(n, -0.022), cut = pole === 0 ? CUT : CUT_ICE;
    spark.lit(center[0], center[1], tip, hot, n);
    glow.lit(center[1], center[2], tip, cut[1], n);
    glow.lit(center[2], center[0], tip, cut[0], n);
    return Object.fromEntries(ids.map((id, k) => [id, rim[k]]));
  };
  const up = [0, 1, 2, 3].map((i) => face(0, i)), low = [0, 1, 2, 3].map((i) => face(1, i));
  const quad = (a, b, c, d) => { const o = mean([a, b, c, d]); heart.lit(a, b, c, EDGE, o); heart.lit(a, c, d, EDGE, o); };
  for (let i = 0; i < 4; i++) {
    const w = 2 + i, x = 2 + ((i + 1) % 4), p = (i + 3) % 4;
    quad(up[i][w], up[i][x], low[i][x], low[i][w]);
    quad(up[i][0], up[i][w], up[p][w], up[p][0]);
    quad(low[i][1], low[i][w], low[p][w], low[p][1]);
    quad(up[i][w], low[i][w], low[p][w], up[p][w]);
  }
  quad(...up.map((f) => f[0])); quad(...low.map((f) => f[1]));
}

// A tiny stretched octahedron at c, its long axis along `axis`.
export function shard(c, r, h, set, axis = V(0, 1, 0), soup = shards) {
  const turn = new Quaternion().setFromUnitVectors(V(0, 1, 0), axis), p = corners(r, h, 0).map((q) => q.applyQuaternion(turn).add(c));
  for (const pole of [0, 1]) for (let i = 0; i < 4; i++) {
    const f = [p[pole], p[2 + i], p[2 + ((i + 1) % 4)]];
    soup.lit(...f, set, mean(f).sub(c));
  }
}
