// Ground dressing: a sand patch shaped as an arc band around the tire stack (the barriers stand on
// it), and one small sun-yellow cone with a cream band and a square foot on the grass.
import { SAND, SAND_ALT, SUN, CREAM } from "./palette.mjs";
import { sand, sunny, cream, band, fan, extrude, chamfer, rr, V, BASE, STACK, PATCH, CONE } from "./shared.mjs";

const UP = () => V(0, 1, 0);

function patch() {
  const n = 16, { r0, r1, a, y } = PATCH;
  const pt = (t, r, yy) => V(STACK.x + Math.cos(t) * r, yy, STACK.z + Math.sin(t) * r);
  const ts = Array.from({ length: n + 1 }, (_, i) => -a + (2 * a * i) / n);
  const jo = ts.map(() => rr(-0.04, 0.02)), ji = ts.map(() => rr(-0.01, 0.03));
  const oT = ts.map((t, i) => pt(t, r1 + jo[i], y)), iT = ts.map((t, i) => pt(t, r0 + ji[i], y));
  const oB = ts.map((t, i) => pt(t, r1 + jo[i] + 0.02, BASE.y)), iB = ts.map((t, i) => pt(t, r0 + ji[i] - 0.02, BASE.y));
  const c = V(STACK.x, y, STACK.z), away = (p) => V(p.x - c.x, 0.4, p.z - c.z), toward = (p) => V(c.x - p.x, 0.4, c.z - p.z);
  // Open strips (not closed rings): top, outer lip and inner lip, plus the two end walls.
  const strip = (A, B, set, out, alt) => {
    for (let i = 0; i < n; i++) band(sand, [A[i], A[i + 1]], [B[i], B[i + 1]], alt && i % 2 ? SAND_ALT : set, out);
  };
  strip(iT, oT, SAND, UP, true);
  strip(oT, oB, SAND, away);
  strip(iB, iT, SAND, toward);
  for (const [k, sg] of [[0, -1], [n, 1]]) {
    const side = () => V(-Math.sin(ts[k]) * sg, 0, Math.cos(ts[k]) * sg);
    band(sand, [iT[k], oT[k]], [iB[k], oB[k]], SAND, side);
  }
}

function cone() {
  const { x, z } = CONE, y = BASE.y;
  extrude(sunny, V(x, y, z), V(x, y + 0.03, z), chamfer(0.22, 0.22, 0.03), SUN, { side: V(1, 0, 0) });
  const r = (rad, yy) => Array.from({ length: 8 }, (_, i) => V(x + Math.cos((i / 8) * Math.PI * 2) * rad, yy, z + Math.sin((i / 8) * Math.PI * 2) * rad));
  const out = (p) => V(p.x - x, 0.3, p.z - z);
  const R = [r(0.08, y + 0.03), r(0.06, y + 0.1), r(0.05, y + 0.14), r(0.022, y + 0.25)];
  band(sunny, R[0], R[1], SUN, out);
  band(cream, R[1], R[2], CREAM, out);
  band(sunny, R[2], R[3], SUN, out);
  fan(sunny, R[3], V(x, y + 0.262, z), SUN, out);
}

export function buildProps() { patch(); cone(); }
