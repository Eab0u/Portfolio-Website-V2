// Ruin-arch soups (one per material), the seeded stream and the chamfered stone block primitive.
import * as THREE from "three";
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup, SUN } from "../lib/soup.mjs";
import { BLUE as BLUES, ICE as ICES, FACE_LAV, FACE_VIO, VIOLET, LAVENDER, ROSEN, GLINT, PERI, WARM } from "./palette.mjs";
export { rr, V };

setSeed(20261222);
export const violet = new Soup();
export const lavender = new Soup();
export const rose = new Soup();
export const seam = new Soup();
export const ice = new Soup(); // ice and blue chunks
export const deep = new Soup(); // the dark indigo step, in its own mesh so its glow tint can stay low
// A stone kind is its soup plus its color sets.
export const VIO = { soup: violet, cool: PERI, face: FACE_VIO, ...VIOLET }, LAV = { soup: lavender, cool: PERI, face: FACE_LAV, ...LAVENDER }, ROSE = { soup: rose, warm: WARM, ...ROSEN };

export const ICE = { soup: ice, ...ICES }, BLUE = { soup: ice, ...BLUES };

// The step for an upright face with normal n: sun side, front, or null (tops, shaded sides, unstepped stones).
export const facing = (face, n) => (!face || n.y > 0.6 || n.dot(SUN) < 0 ? null : n.z > 0.6 ? face.front : face.sun);

// Rigid placement: position plus rotations (radians) applied in x, y, z order.
export const place = (x, y, z, rx = 0, ry = 0, rz = 0) =>
  new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);

const OTHER = [[1, 2], [0, 2], [0, 1]];
const bit = (i, a) => (i >> a) & 1;

// Splits a face into two flanks and a V-shaped chisel cut that stops at the bevels.
function carve(tri, F, n, body, groove) {
  const on = (t, d = 0) => [F[0].clone().lerp(F[1], t), F[3].clone().lerp(F[2], t)].map((p) => p.addScaledVector(n, -d));
  const rows = [on(0), on(0.36), on(0.5, 0.02), on(0.64), on(1)];
  for (let i = 0; i < 4; i++) {
    const [a, d] = rows[i], [b, c] = rows[i + 1], set = i === 1 || i === 2 ? groove : body;
    tri(a, b, c, set); tri(a, c, d, set);
  }
  for (const e of [0, 1]) tri(rows[1][e], rows[2][e], rows[3][e], groove);
}

// Chamfered six-sided stone from 8 corners (bit 0 = x side, bit 1 = y side, bit 2 = z side).
// cut: bevel size. chips: { corner: size } gives broken corners. puff: how far each face's off-center
// peak is raised, so faces read as hewn facets. stepped: give the upright faces one value step per direction.
// sides: color set for the upright faces. glint: warm sunlit bevels. groove: color set of a chisel cut
// across the outer (y) face. core: [bit, set, alt] hollows one x face into a dark broken inner core. alt: use the deeper body set.
export function block(kind, corners, { cut = 0.012, chips = {}, puff = 0.006, alt = false, sides, glint = false, stepped = false, groove, core, m } = {}) {
  const Q = corners.map((p) => (m ? p.clone().applyMatrix4(m) : p.clone()));
  const mid = Q.reduce((s, p) => s.add(p), V()).divideScalar(8), out = (p) => V().subVectors(p, mid);
  const d = Q.map((_, i) => chips[i] ?? cut), { soup } = kind, body = alt ? kind.alt : kind.body;
  // Never cut past 42% of an edge, so big chips on thin stones cannot fold over.
  const lerpTo = (i, a) => { const e = V().subVectors(Q[i ^ (1 << a)], Q[i]), l = e.length(); return e.multiplyScalar(Math.min(d[i], l * 0.42) / l); };
  // The point of corner i on the face perpendicular to axis a: pulled in along both face edges.
  const on = (i, a) => Q[i].clone().add(lerpTo(i, OTHER[a][0])).add(lerpTo(i, OTHER[a][1]));
  const tri = (a, b, c, set) => soup.lit(a, b, c, set, out(V().add(a).add(b).add(c).divideScalar(3)));
  for (let a = 0; a < 3; a++) for (const s of [0, 1]) {
    const [u, w] = OTHER[a], ids = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([i, j]) => (s << a) | (i << u) | (j << w));
    const F = ids.map((i) => on(i, a)), n = V().subVectors(F[1], F[0]).cross(V().subVectors(F[3], F[0])).normalize();
    const c = F.reduce((t, p) => t.add(p), V()).divideScalar(4);
    if (n.dot(out(c)) < 0) n.negate();
    c.lerp(F[Math.floor(rr(0, 4))], rr(0.1, 0.35)).addScaledVector(n, puff);
    const paint = (stepped && facing(kind.face, n)) || body;
    if (groove && a === 1 && s) { carve(tri, F, n, paint, groove); continue; }
    if (core && a === 0 && s === core[0]) {
      c.addScaledVector(n, -0.026);
      for (let k = 0; k < 4; k++) deep.lit(F[k], F[(k + 1) % 4], c, core[1 + (k % 2)], n);
      continue;
    }
    if (sides && Math.abs(n.y) < 0.5) { for (let k = 0; k < 4; k++) deep.lit(F[k], F[(k + 1) % 4], c, sides, n); continue; }
    const accent = n.dot(SUN) < -0.2 ? kind.cool : n.y > 0.5 ? kind.warm : null;
    for (let k = 0; k < 4; k++) tri(F[k], F[(k + 1) % 4], c, (k === 1 && accent) || paint);
  }
  for (let a = 0; a < 3; a++) for (let i = 0; i < 8; i++) if (!bit(i, a)) {
    const j = i | (1 << a), [u, w] = OTHER[a];
    const p = [on(i, u), on(j, u), on(j, w), on(i, w)];
    const n = out(p.reduce((t, q) => t.add(q), V()).divideScalar(4)), f = V().subVectors(p[1], p[0]).cross(V().subVectors(p[3], p[0])).normalize();
    const rim = glint && Math.abs(f.dot(SUN)) > 0.72 && n.y > 0 && n.dot(SUN) > 0 ? GLINT : kind.rim;
    tri(p[0], p[1], p[2], rim); tri(p[0], p[2], p[3], rim);
  }
  for (let i = 0; i < 8; i++) tri(on(i, 0), on(i, 1), on(i, 2), chips[i] ? kind.chip : kind.rim);
}

// Lifts the fan centers (c = [x, y]) of a flat slab's faces along z, so each face breaks into real facets.
export function hew(soup, c, lift) {
  for (let i = 0; i < soup.pos.length; i += 3)
    if (Math.hypot(soup.pos[i] - c[0], soup.pos[i + 1] - c[1]) < 1e-6) soup.pos[i + 2] += Math.sign(soup.pos[i + 2]) * lift;
  return soup;
}

// Corners of a w x h x d box around the origin; top scale t tapers it, jit nudges every corner.
export const boxCorners = (w, h, d, t = 1, jit = 0) => Array.from({ length: 8 }, (_, i) => {
  const s = bit(i, 1) ? t : 1, j = () => (jit ? rr(-jit, jit) : 0);
  return V((bit(i, 0) - 0.5) * w * s + j(), (bit(i, 1) - 0.5) * h + j(), (bit(i, 2) - 0.5) * d * s + j());
});

// A loose stone: a small lopsided block with one large broken corner, turned any way.
export function chunk(kind, x, y, z, r, alt = false) {
  const m = place(x, y, z, rr(-0.6, 0.6), rr(0, 3), rr(-0.6, 0.6));
  block(kind, boxCorners(r * 2, r * 1.5, r * 1.6, 0.8, r * 0.22), { cut: r * 0.22, chips: { [Math.floor(rr(0, 8))]: r * 0.6 }, puff: r * 0.08, alt, m });
}
