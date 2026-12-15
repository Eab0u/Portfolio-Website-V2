// The mast: a tall tapered chamfered-square blue column (three value steps by sun angle) with a flared
// foot, three night collars, a deep junction box on the front, a violet service panel strip on the left
// and a deep cable conduit up the back. Four splayed
// light-blue corner legs brace it from the plinth to mid height, with horizontal struts and X cross
// braces on the front, back and left faces (the right face stays open for the ladder).
import { MAST_SET, BLUE_LIGHT, BLUE_DEEP, NIGHT, VIOLET, SUN, SUN_DEEP } from "./palette.mjs";
import { blue, deep, night, violet, sunny, V, ball, extrude, chamfer, MAST, hw } from "./shared.mjs";
import { stack, brick } from "../lib/plate.mjs";
import { band, fan } from "../lib/rings.mjs";

const SQ = chamfer(2, 2, 0.3);
const LEG_TOP = 0.95;
const ROD = chamfer(0.05, 0.05, 0.012), BRACE = chamfer(0.03, 0.03, 0.008);

const collar = (y) => stack(night, 0, 0, [[y, hw(y) * 0.98], [y + 0.012, hw(y) + 0.018], [y + 0.05, hw(y) + 0.018], [y + 0.062, hw(y) * 0.98]], SQ, () => NIGHT, false);

// A corner leg in direction (sx, sz): from the plinth top out at the corner up into the mast corner.
const legEnds = (sx, sz) => [V(sx * 0.19, MAST.y0 - 0.01, sz * 0.19), V(sx * hw(LEG_TOP) * 0.8, LEG_TOP, sz * hw(LEG_TOP) * 0.8)];
const on = ([a, b], t) => a.clone().lerp(b, t);

export function buildMast() {
  const { y0, y1 } = MAST;
  const rows = [[y0 - 0.02, hw(y0) * 1.25], [y0 + 0.04, hw(y0) * 1.2], [y0 + 0.1, hw(y0 + 0.1)]];
  for (let k = 1; k <= 6; k++) { const y = y0 + 0.1 + ((y1 - y0 - 0.1) * k) / 6; rows.push([y, hw(y)]); }
  // Every facet steps light, mid or shadow by its angle to the sun (three clear values round the mast).
  const rings = rows.map(([y, s]) => SQ.map(([u, v]) => V(u * s, y, v * s)));
  for (let i = 0; i < rings.length - 1; i++) {
    const out = (p) => V(p.x, (rows[i][1] - rows[i + 1][1]) * 0.6, p.z);
    band(blue, rings[i], rings[i + 1], i === 0 ? BLUE_DEEP : MAST_SET, out);
  }
  fan(blue, rings[rings.length - 1], V(0, y1, 0), MAST_SET, () => V(0, 1, 0));
  collar(0.68); collar(1.12); collar(1.56);
  // Junction box on the front face with a sun latch, and a deep cable conduit up the back face.
  const jy = 1.3, jz = hw(jy);
  brick(deep, V(0, jy, jz + 0.03), V(0.07, 0, 0), V(0, 0.09, 0), V(0, 0, 0.03), BLUE_DEEP);
  brick(blue, V(0, jy + 0.095, jz + 0.035), V(0.08, 0, 0), V(0, 0.01, 0), V(0, 0, 0.038), BLUE_LIGHT);
  ball(sunny, V(0.035, jy, jz + 0.062), 0.014, SUN);
  extrude(deep, V(0, 0.3, -hw(0.3) - 0.022), V(0, 1.9, -hw(1.9) - 0.022), chamfer(0.03, 0.03, 0.008), BLUE_DEEP);
  // A violet service panel strip on the left face with two sun bolts.
  for (let k = 0; k < 3; k++) {
    const ya = 1.2 + k * 0.11, yb = ya + 0.09, P = (y, z, d) => V(-hw(y) - d, y, z);
    brick(violet, P((ya + yb) / 2, 0, 0.012), V(-0.012, 0, 0), V(-(hw(yb) - hw(ya)) * 0.5, (yb - ya) / 2, 0), V(0, 0, hw(ya) * 0.55), VIOLET);
  }
  for (const y of [1.175, 1.535]) ball(sunny, V(-hw(y) - 0.01, y, 0), 0.014, SUN);
  // Corner legs with sun foot shoes.
  const legs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => legEnds(sx, sz));
  for (const L of legs) {
    extrude(blue, L[0], L[1], ROD, BLUE_LIGHT, { side: V(0, 1, 0) });
    extrude(sunny, on(L, 0), on(L, 0.07), chamfer(0.07, 0.07, 0.016), SUN_DEEP, { side: V(0, 1, 0) });
  }
  // Faces between neighbour legs: front (0,1), left (1,2), back (2,3). The right face (3,0) holds the ladder.
  for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) {
    const A = legs[i], B = legs[j];
    for (const t of [0.12, 0.58]) extrude(blue, on(A, t), on(B, t), BRACE, BLUE_LIGHT);
    extrude(blue, on(A, 0.12), on(B, 0.58), BRACE, BLUE_LIGHT);
    extrude(blue, on(B, 0.12), on(A, 0.58), BRACE, BLUE_LIGHT);
  }
}
