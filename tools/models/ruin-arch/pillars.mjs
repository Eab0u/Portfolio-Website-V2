// The two pillars: two-tier plinth, a shaft split by a jagged crack with a glowing seam inside, and a
// sand-rose capital. Shaft pieces are front outlines pushed through the depth, so cracks wrap all sides.
import { centroid, face, inset, plate, ring } from "../lib/plate.mjs";
import { FACE_DARK, FACE_LAV, FACE_MID, FACE_VIO, INDIGO, PERI, SEAM, SHAFT_DARK, SHAFT_LIGHT, SHAFT_MID } from "./palette.mjs";
import { Soup, SUN } from "../lib/soup.mjs";
import { block, boxCorners, deep, facing, hew, place, rr, seam, V, VIO, LAV, ROSE } from "./shared.mjs";

export const PX = 0.335, SPRING = 0.6;
const W = 0.17, D = 0.17, Y0 = 0.235, Y1 = 0.53;

// Copies a scratch soup into `to`, turned by `rz` around (cx, cy) and moved by (dx, dz).
function drop(from, to, cx, cy, rz = 0, dx = 0, dz = 0) {
  const c = Math.cos(rz), s = Math.sin(rz);
  for (let i = 0; i < from.pos.length; i += 3) {
    const x = from.pos[i] - cx, y = from.pos[i + 1] - cy;
    to.pos.push(cx + x * c - y * s + dx, cy + x * s + y * c, from.pos[i + 2] + dz);
  }
  for (const v of from.col) to.col.push(v);
  to.tris += from.tris;
}

// A side wall under edge p -> q: long ones get a raised off-center peak, with one periwinkle facet in shade.
function hewnWall(s, night, [x0, y0], [x1, y1], z, tone, dark, steps) {
  const out = V(y1 - y0, x0 - x1, 0).normalize(), big = Math.abs(y1 - y0) > 0.06;
  const shade = dark && out.x < -0.8, set = shade ? INDIGO : facing(steps, out) ?? tone, to = shade ? night : s; // the wall away from the sun drops to indigo
  const F = [V(x0, y0, -z), V(x1, y1, -z), V(x1, y1, z), V(x0, y0, z)];
  if (!big) { to.lit(F[0], F[1], F[2], set, out); to.lit(F[0], F[2], F[3], set, out); return; }
  const c = V((x0 + x1) / 2, y0 + (y1 - y0) * 0.6, z * 0.25).addScaledVector(out, 0.008);
  F.forEach((p, k) => (k === 0 && out.dot(SUN) < 0 ? s.lit(p, F[1], c, PERI, out) : to.lit(p, F[(k + 1) % 4], c, set, out)));
}

// One shaft piece: outline (relative x, absolute y), chamfered front and back rims.
function piece(kind, P, set, steps, move = {}) {
  const s = new Soup(), night = new Soup(), [cx, cy] = centroid(P);
  const c = [cx + rr(-0.025, 0.025), cy + rr(-0.012, 0.012) - (move.low ?? 0)];
  // `low` drops the fan center of a short piece so it can see every point of the jagged edge.
  const I = inset(P, 0.013), z = D / 2 - 0.013;
  for (const d of [1, -1]) { ring(s, P, d * z, I, (d * D) / 2, kind.soup === VIO.soup ? SHAFT_LIGHT : set, d); face(s, I, (d * D) / 2, d > 0 ? steps.front : set, d, c); }
  P.forEach((p, i) => hewnWall(s, night, p, P[(i + 1) % P.length], z, set, kind.soup === VIO.soup, steps));
  hew(s, c, 0.011);
  drop(s, kind.soup, cx, cy, move.rz, move.dx, move.dz);
  drop(night, deep, cx, cy, move.rz, move.dx, move.dz);
}

// cracks: jagged lines [[u, y], ...] from left to right (u in -1..1); parts: one entry per piece, bottom up.
function shaft(x, cracks, parts, gap = 0.021) {
  const X = (u) => x + (u * W) / 2, c = 0.018, hw = W / 2;
  const bottom = [[x - hw, Y0], [x + hw, Y0]], top = [[x + hw, Y1 - c], [x + hw - c, Y1], [x - hw + c, Y1], [x - hw, Y1 - c]];
  parts.forEach(({ kind, tone, steps, notch, ...move }, i) => {
    const lo = i ? cracks[i - 1].map(([u, y]) => [X(u), y + gap / 2]) : bottom;
    const hi = i < cracks.length ? cracks[i].map(([u, y]) => [X(u), y - gap / 2]).reverse() : notch ? notch.map(([u, y]) => [X(u), y]) : top;
    piece(kind, [...lo, ...hi], tone ?? kind.body, steps, move);
  });
  for (const line of cracks) {
    const k = 0.86, h = gap / 2 + 0.006;
    const P = [...line.map(([u, y]) => [X(u * k), y - h]), ...line.map(([u, y]) => [X(u * k), y + h]).reverse()];
    plate(seam, P, -D / 2 + 0.012, D / 2 - 0.012, SEAM);
  }
}

function foot(x, chipsA, chipsB) {
  block(VIO, boxCorners(0.27, 0.06, 0.27), { m: place(x, 0.165, 0), cut: 0.014, chips: chipsA, alt: true, sides: INDIGO });
  block(LAV, boxCorners(0.23, 0.05, 0.225), { m: place(x, 0.215, 0), cut: 0.012, chips: chipsB, stepped: true });
}
function capital(x, chips, rz = 0) {
  block(ROSE, boxCorners(0.235, 0.05, 0.225), { m: place(x, 0.553, 0, 0, 0, rz), cut: 0.013, chips });
  block(LAV, boxCorners(0.2, 0.03, 0.2), { m: place(x, 0.589, 0, 0, 0, rz), cut: 0.008, puff: 0.002 });
}

export function buildPillars() {
  foot(-PX, { 4: 0.05 }, { 7: 0.04 });
  foot(PX, { 7: 0.035, 1: 0.03 }, { 5: 0.05 });
  shaft(-PX, [[[-1, 0.35], [-0.35, 0.385], [0.1, 0.35], [1, 0.41]]],
    [{ kind: VIO, tone: SHAFT_DARK, steps: FACE_DARK, low: 0.03 }, { kind: VIO, tone: SHAFT_LIGHT, steps: FACE_MID, dx: 0.008, rz: 0.015 }]);
  shaft(PX, [[[-1, 0.335], [-0.2, 0.3], [0.3, 0.335], [1, 0.29]], [[-1, 0.45], [-0.3, 0.47], [0.25, 0.42], [1, 0.44]]],
    [{ kind: VIO, tone: SHAFT_MID, steps: FACE_VIO, low: 0.022 }, { kind: LAV, steps: FACE_LAV, dx: 0.012, dz: 0.008 }, { kind: VIO, tone: SHAFT_DARK, steps: FACE_DARK, dx: -0.004, notch: [[1, 0.475], [0.55, 0.505], [0.5, Y1], [-0.8, Y1], [-1, Y1 - 0.018]] }]);
  capital(-PX, { 6: 0.05 });
  capital(PX, { 5: 0.06, 3: 0.035 });
}
