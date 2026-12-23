// Floating footing: a narrow violet rock with a tapered, faceted underside, cracked paving stones in
// two halves with a mint rift between them, the fallen keystone and some rubble.
import { band, fan } from "../lib/rings.mjs";
import { centroid, slab } from "../lib/plate.mjs";
import { Soup } from "../lib/soup.mjs";
import { ringAround } from "../lib/shapes.mjs";
import { INDIGO, ROCK, ROCK_DEEP, ROCK_TOP, SEAM, SHAFT_LIGHT, SHAFT_MID } from "./palette.mjs";
import { block, boxCorners, chunk, deep, hew, place, rr, V, violet, rose, seam, VIO, LAV, ROSE } from "./shared.mjs";

const N = 14, RX = 0.505, RZ = 0.295;

// Broken outline: radius factor per rim point, with three deep bites.
const WORN = [1, 1.12, 0.7, 1.03, 1, 0.98, 1.08, 0.94, 1.1, 0.72, 1, 1.04, 0.7, 1.12];

// Top deck, a broken rim and an underside cut into one long off-center shard (tip at y = -DEPTH).
export const DEPTH = 0.33;
export function buildRock() {
  const jit = Array.from({ length: N }, () => [rr(-0.18, 0.18), rr(0.93, 1.07), rr(-1, 1)]);
  const ring = (k, y, dy, ox = 0, zig = 0) => jit.map(([a, r, j], i) => {
    const t = ((i + a) / N) * Math.PI * 2, q = k * r * WORN[i];
    return V(ox + Math.cos(t) * RX * q, y + j * dy + (i % 2 ? zig : -zig), Math.sin(t) * RZ * q);
  });
  // Stepped strata from the rim down: violet rock, a sand-rose band, a mid violet tier, then the indigo shard.
  const high = ring(1, 0.096, 0.008), r1 = ring(0.95, 0.045, 0.008, 0, 0.008), r2 = ring(0.88, 0.0, 0.008, -0.01, 0.01);
  const r3 = ring(0.76, -0.095, 0.012, -0.03, 0.02), low = ring(0.44, -0.2, 0.012, -0.1, 0.03);
  const lip = ring(0.96, 0.118, 0.004), top = ring(0.76, 0.128, 0.007), alt = (i) => (i % 3 === 1 ? ROCK_TOP : i % 3 ? VIO.alt : VIO.body);
  const side = (p) => V(p.x, -0.15, p.z), up = () => V(0, 1, 0);
  band(violet, high, r1, ROCK, side, (i) => (i % 4 === 1 ? SHAFT_LIGHT : ROCK));
  band(rose, r1, r2, ROSE.alt, side, (i) => (i % 3 ? ROSE.alt : ROSE.body));
  band(violet, r2, r3, SHAFT_MID, side, (i) => [SHAFT_MID, ROCK_DEEP, SHAFT_LIGHT][i % 3]);
  band(deep, r3, low, INDIGO, side);
  const tip = V(-0.15, -DEPTH, 0.01);
  low.forEach((p, i) => {
    const q = low[(i + 1) % N], light = i === 3 || i === 7;
    (light ? violet : deep).lit(p, q, tip, light ? SHAFT_MID : INDIGO, side(p.clone().lerp(q, 0.5)));
  });
  // Hanging spikes: four-sided points rooted inside the rock.
  for (const [soup, set, x, z, r, y0, len] of [[seam, SEAM, 0.12, 0.2, 0.03, 0, 0.17], [rose, ROSE.body, 0.33, 0.02, 0.042, 0, 0.21], [violet, SHAFT_LIGHT, -0.02, -0.17, 0.042, -0.02, 0.21]])
    fan(soup, ringAround(V(x, y0, z), V(0, 1, 0), r, 4, 0.2), V(x, y0 - len, z), set, (p) => V(p.x - x, 0, p.z - z));
  band(violet, high, lip, VIO.rim, (p) => V(p.x, 0.4, p.z));
  band(violet, lip, top, ROCK_TOP, up, alt);
  fan(violet, top, V(0, 0.13, 0), ROCK_TOP, up, alt);
}

// Heaved pavers and jutting slab corners around the rim and three small mint nubs. Built last to keep the random stream.
export function buildWear() {
  const slabAt = (kind, w, h, d, m, chips) => block(kind, boxCorners(w, h, d), { m, cut: 0.009, puff: 0.004, chips });
  slabAt(LAV, 0.17, 0.045, 0.1, place(0.44, 0.122, 0.152, 0.12, 0.5, -0.06), { 7: 0.035 });
  slabAt(ROSE, 0.13, 0.04, 0.085, place(-0.43, 0.122, -0.147, -0.12, 0.5, 0.08), { 2: 0.03 });
  slabAt(LAV, 0.14, 0.05, 0.09, place(0.1, 0.15, -0.23, -0.2, -0.15, 0.16), { 3: 0.03 });
  slabAt(VIO, 0.12, 0.05, 0.085, place(-0.13, 0.15, 0.235, 0.22, -0.2, -0.14), { 6: 0.03 });
  slabAt(VIO, 0.16, 0.045, 0.1, place(0.43, 0.122, -0.152, -0.1, -0.5, -0.07), { 1: 0.035 });
  for (const [x, z, r, h] of [[0.075, 0.262, 0.019, 0.05], [-0.185, -0.175, 0.021, 0.06], [0.19, -0.165, 0.016, 0.042]]) {
    const foot = ringAround(V(x, 0.118, z), V(0, 1, 0), r, 5, 0.3), hip = ringAround(V(x, 0.118 + h * 0.6, z), V(0, 1, 0), r * 0.85, 5, 0.3);
    const out = (p) => V(p.x - x, 0.2 * r, p.z - z);
    band(seam, foot, hip, SEAM, out);
    fan(seam, hip, V(x + r * 0.2, 0.118 + h * 1.2, z), SEAM, out);
  }
}

// Paving: flat stones with beveled rims. Outlines are [x, z]; built as upright slabs, then laid down.
export function buildPaving() {
  const lay = (kind, P, y0, y1) => {
    const s = new Soup(), set = kind.body, F = P.map(([x, z]) => [x, -z]), c = centroid(F);
    slab(s, F, y0, y1, set, 0.01, 1, { c });
    hew(s, c, 0.006);
    for (let i = 0; i < s.pos.length; i += 3) kind.soup.pos.push(s.pos[i], s.pos[i + 2], -s.pos[i + 1]);
    for (const c of s.col) kind.soup.col.push(c);
    kind.soup.tris += s.tris;
  };
  lay(LAV, [[-0.17, -0.2], [-0.02, -0.23], [0.0, -0.08], [-0.05, 0.0], [-0.17, 0.0]], 0.12, 0.156);
  lay(ROSE, [[-0.17, 0.02], [-0.05, 0.02], [-0.01, 0.1], [-0.05, 0.24], [-0.17, 0.21]], 0.12, 0.15);
  lay(ROSE, [[0.02, -0.23], [0.17, -0.2], [0.17, -0.03], [0.0, 0.0], [0.04, -0.08]], 0.12, 0.162);
  lay(LAV, [[0.0, 0.025], [0.17, -0.005], [0.17, 0.2], [0.0, 0.24], [0.035, 0.1]], 0.12, 0.144);
  rift();
}

// The mint rift: a thin low ridge along the jagged joint between the left and right paving halves.
function rift() {
  const L = [[0, -0.235], [0.02, -0.08], [-0.025, 0.01], [0.012, 0.1], [-0.025, 0.245]], w = 0.009;
  for (let i = 0; i < 4; i++) {
    const p = (k, dx, y) => V(L[k][0] + dx, y, L[k][1]);
    for (const s of [-1, 1]) {
      const a = p(i, s * w, 0.128), b = p(i + 1, s * w, 0.128), c = p(i + 1, 0, 0.143), d = p(i, 0, 0.143);
      seam.lit(a, b, c, SEAM, V(s, 1, 0)); seam.lit(a, c, d, SEAM, V(s, 1, 0));
    }
  }
}

export function buildRubble() {
  const k = Array.from({ length: 8 }, (_, i) => V((i & 1 ? 1 : -1) * (i & 2 ? 0.075 : 0.052), i & 2 ? 0.07 : -0.07, i & 4 ? 0.055 : -0.055));
  block(ROSE, k, { m: place(0.06, 0.205, 0.15, -0.25, 0.5, 1.2), cut: 0.012, chips: { 3: 0.045 } });
  chunk(VIO, -0.09, 0.165, 0.2, 0.032);
  chunk(LAV, -0.13, 0.16, -0.17, 0.034);
  chunk(VIO, 0.07, 0.165, -0.16, 0.042);
  chunk(ROSE, 0.0, 0.158, -0.22, 0.02);
  chunk(LAV, -0.3, 0.145, 0.185, 0.026);
  chunk(ROSE, -0.235, 0.14, 0.215, 0.017);
  chunk(ROSE, 0.43, 0.158, -0.178, 0.026);
}
