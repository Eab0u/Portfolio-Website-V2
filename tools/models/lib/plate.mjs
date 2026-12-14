// Flat plates shared by model generators: a 2D outline in the XY plane pushed along z (signs, panels,
// badges, brackets), inset outlines, flat or bevelled rings between two outlines, and lathe stacks.
// Outlines are lists of [x, y] points, convex or star-shaped around their fan center.
import { V } from "./soup.mjs";
import { band, fan } from "./rings.mjs";

const area = (P) => P.reduce((s, [x, y], i) => { const [x2, y2] = P[(i + 1) % P.length]; return s + x * y2 - x2 * y; }, 0) / 2;
export const centroid = (P) => P.reduce((a, [x, y]) => [a[0] + x / P.length, a[1] + y / P.length], [0, 0]);
const unit = ([x, y]) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

// Points on an arc around (cx, cy) from angle a0 to a1 (radians), n segments (n + 1 points).
export const arc = (cx, cy, r, a0, a1, n) =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
// A regular n-gon outline around (cx, cy), phase k (in steps).
export const ngon = (cx, cy, r, n, k = 0.5) => arc(cx, cy, r, (k / n) * Math.PI * 2, ((n + k) / n) * Math.PI * 2, n).slice(0, n);
// An axis-aligned rectangle outline.
export const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// Moves every corner of a convex outline inward by d (along the corner bisector).
export function inset(P, d) {
  const s = Math.sign(area(P)) || 1, n = P.length;
  return P.map((p, i) => {
    const a = P[(i + n - 1) % n], b = P[(i + 1) % n];
    const n1 = unit([-(p[1] - a[1]) * s, (p[0] - a[0]) * s]), n2 = unit([-(b[1] - p[1]) * s, (b[0] - p[0]) * s]);
    const m = unit([n1[0] + n2[0], n1[1] + n2[1]]), k = d / Math.max(0.2, m[0] * n1[0] + m[1] * n1[1]);
    return [p[0] + m[0] * k, p[1] + m[1] * k];
  });
}

const at = (P, z) => P.map(([x, y]) => V(x, y, z));

// Side walls of outline P from z0 to z1, each lit by its own edge normal. opts: { pick(i), inward (hole walls) }.
export function walls(soup, P, z0, z1, set, opts = {}) {
  const s = (Math.sign(area(P)) || 1) * (opts.inward ? -1 : 1);
  P.forEach(([x0, y0], i) => {
    const [x1, y1] = P[(i + 1) % P.length], out = V((y1 - y0) * s, -(x1 - x0) * s, 0), k = opts.pick ? opts.pick(i) : set;
    soup.lit(V(x0, y0, z0), V(x1, y1, z0), V(x1, y1, z1), k, out);
    soup.lit(V(x0, y0, z0), V(x1, y1, z1), V(x0, y0, z1), k, out);
  });
}

// A flat face of outline P at depth z, facing +z (dir 1) or -z (dir -1), fanned from c.
export function face(soup, P, z, set, dir = 1, c = centroid(P), pick) {
  fan(soup, at(P, z), V(c[0], c[1], z), set, () => V(0, 0, dir), pick);
}

// A ring between outline A at depth za and outline B at depth zb (same point count), facing dir in z.
// Equal depths give a flat frame; different depths give a bevel. dir may be an out(p) function instead.
export function ring(soup, A, za, B, zb, set, dir = 1, pick) {
  const c = centroid(A), out = typeof dir === "function" ? dir : (p) => V((p.x - c[0]) * 0.3, (p.y - c[1]) * 0.3, dir);
  band(soup, at(A, za), at(B, zb), set, out, pick);
}

// A plate: outline P from z0 (back) to z1 (front). opts: { front, back (sets, or false to skip), c, pick }.
export function plate(soup, P, z0, z1, set, opts = {}) {
  walls(soup, P, z0, z1, set, opts);
  if (opts.front !== false) face(soup, P, z1, opts.front ?? set, 1, opts.c);
  if (opts.back !== false) face(soup, P, z0, opts.back ?? set, -1, opts.c);
}

// A plate whose face at the dir end (1 = front z1, -1 = back z0, 0 = both) has a chamfered rim of size b,
// so the edge catches a highlight. A one-sided slab stays open at the other end (it sits against
// something). opts: { face (set), facePick(i), c (fan center), pick (walls) }.
export function slab(soup, P, z0, z1, set, b, dir = 1, opts = {}) {
  const I = inset(P, b), ends = dir === 0 ? [1, -1] : [dir];
  walls(soup, P, ends.includes(-1) ? z0 + b : z0, ends.includes(1) ? z1 - b : z1, set, opts);
  for (const d of ends) {
    const zf = d > 0 ? z1 : z0;
    ring(soup, P, zf - d * b, I, zf, set, d);
    face(soup, I, zf, opts.face ?? set, d, opts.c, opts.facePick);
  }
  return I;
}

// An open strip between polylines A (depth za) and B (depth zb) with the same point count, facing dir in z.
export function strip(soup, A, za, B, zb, set, dir = 1) {
  for (let i = 0; i < A.length - 1; i++) {
    const a = V(...A[i], za), b = V(...A[i + 1], za), c = V(...B[i + 1], zb), d = V(...B[i], zb), out = V(0, 0, dir);
    soup.lit(a, b, c, set, out); soup.lit(a, c, d, set, out);
  }
}

// Lathe stack around a vertical axis at (x, z): rows [[y, scale], ...] of profile prof ([u, v] points);
// setFor(i) colors the band from row i to row i + 1. The top row is capped with a fan.
export function stack(soup, x, z, rows, prof, setFor, cap = true) {
  const rings = rows.map(([y, s]) => prof.map(([u, v]) => V(x + u * s, y, z + v * s)));
  for (let i = 0; i < rows.length - 1; i++) {
    const c = V(x, (rows[i][0] + rows[i + 1][0]) / 2, z);
    band(soup, rings[i], rings[i + 1], setFor(i), (p) => V(p.x - c.x, (rows[i][1] - rows[i + 1][1]) * 0.6, p.z - c.z));
  }
  const top = rows[rows.length - 1];
  if (cap) fan(soup, rings[rings.length - 1], V(x, top[0], z), setFor(rows.length - 2), () => V(0, 1, 0));
  return rings;
}

// An oriented box centered at c with half-axis vectors ax, ay, az (any orientation): envelopes, planks, flags.
export function brick(soup, c, ax, ay, az, set, pick) {
  const P = (i, j, k) => c.clone().addScaledVector(ax, i).addScaledVector(ay, j).addScaledVector(az, k);
  const sides = [[ax, ay, az], [ax.clone().negate(), ay, az], [ay, az, ax], [ay.clone().negate(), az, ax], [az, ax, ay], [az.clone().negate(), ax, ay]];
  sides.forEach(([n, u, w], f) => {
    const o = c.clone().add(n), a = o.clone().sub(u).sub(w), b = o.clone().add(u).sub(w), d = o.clone().add(u).add(w), e = o.clone().sub(u).add(w);
    const s = pick ? pick(f) : set;
    soup.lit(a, b, d, s, n); soup.lit(a, d, e, s, n);
  });
  return P;
}
