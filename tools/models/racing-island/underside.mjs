// Rim and underside, in the hub island's family: a snow bevel with hanging icicles, an ice cliff
// band, a sand stone lip, violet strata with ice-lit ledges, a three-point coral tip, and fused
// stalactites. Rings follow the island's own outline (ANG and rimR in shared.mjs).
import { POLE, SUN, SNOW, SNOW2, CLIFF, CLIFFU, ICE, STONE, STONED, GROSE, ICEV, PEACH, GARNET, VHI, VIOLET, VIOLETL, VIOLETD, TIP, SPIKE } from "./palette.mjs";
import { main, ember, lamp, box, ring, bridge, rimR, rimPt, rr, V, N } from "./shared.mjs";

// [y, radius fraction, points, band, jitter key]. Outward steps make ice-lit ledges; the lower cone
// gets its own ledge and a creased drop below it so it never reads as one smooth funnel. A two-facet mint
// ledge splits the ice cliff into three bands (upper ice, mint, lower ice).
const PROFILE = [
  [-0.32, 0.985, 64, CLIFFU, "a"], [-0.335, 1.015, 64, POLE, "a"], [-0.41, 1.015, 64, POLE, "a"], [-0.425, 0.985, 64, CLIFF, "a"],
  [-0.5, 0.985, 64, ICEV, "a"], [-0.56, 1.0, 64, STONE, "a"],
  [-0.655, 0.982, 64, STONE, "a"], [-0.68, 0.982, 64, GROSE, "a"], [-0.78, 0.95, 64, STONED, "a"],
  [-0.88, 0.8, 32, VHI, "b"], [-1.3, 0.62, 32, VHI, "c"], [-1.36, 0.66, 32, VHI, "c"], [-1.46, 0.63, 32, VIOLET, "c"],
  [-1.95, 0.44, 16, VIOLET, "d"], [-2.0, 0.47, 16, VIOLET, "d"], [-2.1, 0.44, 16, VIOLET, "d"], [-2.2, 0.41, 16, VHI, "d"],
  [-2.3, 0.33, 8, VIOLET, "e"], [-2.34, 0.37, 8, VHI, "e"], [-2.66, 0.24, 8, VIOLET, "e"], [-2.8, 0.15, 8, TIP, "e"],
];

export function buildUnderside(rim) {
  const bevel = rim.map((p) => V(p.x * 1.025, p.y - 0.09, p.z * 1.025));
  bridge(rim, bevel, SNOW);
  let prev = bevel.map((p, i) => V(p.x * 0.995, -0.14 - [0.12, 0.02, 0.07, 0.03][i % 4], p.z * 0.995));
  bridge(bevel, prev, SNOW2);
  const rings = PROFILE.map(([y, s, n, set, key]) => {
    // Coarse lower rings push every second vertex out and the others in, so no cone face stays one big plane.
    const r = ring(key, s, y, n).map((p, i) => (n > 16 ? p : p.multiply(V(i % 2 ? 1.09 : 0.95, 1, i % 2 ? 1.09 : 0.95))));
    // Tall violet ribbons get three creases (1/4, 1/2 tilted across x, 3/4) pushed out with alternating
    // depth, with light and dark violet in two-column blocks that swap each row, so they read as bands (no rng).
    const h = prev[0].y - y;
    if ((set === VHI || set === VIOLET) && h > 0.3) {
      const st = prev.length / n, at = (t, i, k, dy) => V().lerpVectors(prev[i * st], r[i], t)
        .multiply(V(1.1 - ((i + k) % 3) * 0.045, 1, 1.1 - ((i + k) % 3) * 0.045)).add(V(0, dy, 0));
      const mids = [0.25, 0.5, 0.75].map((t, k) => r.map((q, i) => at(t, i, k, h * ((i + k) % 2 ? 0.07 : -0.06) + (k === 1 ? h * 0.09 * q.x : 0))));
      [prev, ...mids, r].reduce((a, b, k) => (bridge(a, b, VIOLETL, undefined, (j) => (((j >> 1) + k) % 2 ? VIOLETL : VIOLETD)), b));
    } else bridge(prev, r, set);
    prev = r; return r;
  });
  // Warm accents: a row of small sun lamps set into the mint ledge, paired against the cool ice.
  ring("a", 1.03, -0.372, 64).forEach((p, i) => i % 8 === 3 && box(lamp, p.x, p.y, p.z, 0.05, 0.035, 0.05, [SUN, SUN, SUN]));
  const tips = [[-3.55, 0.5], [-3.15, 2.6], [-3.3, 4.6]].map(([y, a]) => V(Math.cos(a) * 0.14, y, Math.sin(a) * 0.14));
  const out = (p) => V(p.x, -0.5, p.z), cut = [0, 3, 5, 8];
  for (let s = 0; s < 3; s++) {
    // Big tip facets alternate coral and peach so the bottom point reads as cut planes, not a smooth cone.
    for (let i = cut[s]; i < cut[s + 1]; i++) main.lit(prev[i], prev[(i + 1) % 8], tips[s], i % 2 ? PEACH : TIP, out(prev[i]));
    const b = prev[cut[s + 1] % 8];
    main.lit(b, tips[s], tips[(s + 1) % 3], PEACH, out(b));
  }
  ember.lit(tips[0], tips[1], tips[2], TIP, V(0, -1, 0));
  return rings;
}

// Icicles under the snow bevel: three-sided tapered cones in two sizes, alternating along the rim.
export function buildIcicles() {
  for (let k = 0; k < 18; k++) {
    const i = (k * 7 + 2) % N, p = rimPt(i, 0.985, -0.12), a = Math.atan2(p.z, p.x), len = k % 2 ? rr(0.18, 0.26) : rr(0.34, 0.5);
    const r = k % 2 ? 0.045 : 0.07, tip = V(p.x * 0.99, p.y - len, p.z * 0.99);
    const base = [0, 1, 2].map((j) => V(p.x + Math.cos(a + j * 2.09) * r, p.y, p.z + Math.sin(a + j * 2.09) * r));
    for (let j = 0; j < 3; j++) main.lit(base[j], base[(j + 1) % 3], tip, ICE, V().subVectors(base[j], p).setY(-0.2));
  }
}

// Stalactites fused into the body, all one coral: three big inner ones and three small outer ones.
export function buildSpikes() {
  [[0.9, 0.36, 0.3, -2.95], [3.0, 0.36, 0.28, -2.8], [5.1, 0.36, 0.3, -2.9],
    [1.95, 0.58, 0.18, -1.75], [4.05, 0.58, 0.17, -1.7], [6.0, 0.58, 0.18, -1.8]].forEach(([a, f, r, y]) => {
    const Rr = rimR(a) * f, c = V(Math.cos(a) * Rr, -0.95, Math.sin(a) * Rr), tip = V(c.x * 1.2, y, c.z * 1.2);
    const ring6 = (yy, rad, k) => Array.from({ length: 6 }, (_, i) => {
      const t = (i / 6) * Math.PI * 2 + a;
      return V(c.x * k + Math.cos(t) * rad, yy, c.z * k + Math.sin(t) * rad);
    });
    const top = ring6(-0.95, r, 1), mid = ring6((-0.95 + y) / 2 + 0.12, r * 0.55, 1.1);
    const low = mid.map((p) => p.clone().lerp(tip, 0.6)), out = (p) => V(p.x - c.x, -0.2, p.z - c.z);
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6;
      // Saturated garnet base, coral middle, peach point.
      main.lit(top[i], top[j], mid[j], GARNET, out(top[i])); main.lit(top[i], mid[j], mid[i], GARNET, out(top[i]));
      ember.lit(mid[i], mid[j], low[j], SPIKE, out(mid[i])); ember.lit(mid[i], low[j], low[i], SPIKE, out(mid[i]));
      main.lit(low[i], low[j], tip, PEACH, out(low[i])); // peach tip
    }
  });
}
