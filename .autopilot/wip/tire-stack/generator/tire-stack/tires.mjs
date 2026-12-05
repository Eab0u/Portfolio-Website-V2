// Stack of four chunky tires: a faceted tread band ringed by 16 equal aligned mid-navy lugs, dark
// navy shoulders and seam rings, a bead step and a deep blue hub hole. Tires alternate electric blue
// and offWhite cream; the top tire carries a thin sun line, a chamfered lip and a glowing mint hub
// cap with a sun bolt ring. Each tire is built at the origin and placed by a chained transform,
// so the middle tires zigzag (offset and tilted) and every tire rests on the one below.
import * as THREE from "three";
import { BLUE, BLUE_ALT, BLUE_BEAD, LUG, CREAM, CREAM_ALT, CREAM_BEAD, SUN, DEEP, SEAM, SHOULDER, EDGE, CREAM_TOP, MINT } from "./palette.mjs";
import { blue, cream, sunny, deep, mint, band, fan, extrude, rect, chamfer, rr, V, STACK, BASE } from "./shared.mjs";

const N = 14, LUGS = 16;
const PITCH = STACK.h - 0.02; // adjacent tires overlap by 0.02
const SINK = 0.035; // the base tire's bottom chamfer sits below the grass
const SCALE = 1.18; // the whole stack is scaled up so the tires tower over the barriers
// A deliberate stagger: tires sit 0.05 left, right, left, right of the stack axis (0.1 steps) and
// each tilts about 3 degrees the other way to the one below, pivoting on the edge that stays down.
const STAGGER = 0.05, STEPS = [[0.1, 0, 0.052], [-0.1, 0, -0.052], [0.1, 0, 0.052]];
// Ring of radius r at height y around (cx, cz), phase k.
const ring = (cx, cz, r, y, k, n = N) => Array.from({ length: n }, (_, i) => {
  const a = ((i + k) / n) * Math.PI * 2;
  return V(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r);
});

function tire(cx, cz, y0, k, warm, top, t) {
  const { R, r, h } = STACK, c = 0.035, y1 = y0 + h, ym = y0 + h / 2;
  const soup = warm ? cream : blue, A = warm ? CREAM : BLUE, B = warm ? CREAM_ALT : BLUE_ALT;
  const radial = (p) => V(p.x - cx, 0, p.z - cz), UP = () => V(0, 1, 0);
  const slope = (sy) => (p) => radial(p).add(V(0, sy * 0.25, 0));
  const R0 = ring(cx, cz, R - c, y0, k), R1 = ring(cx, cz, R, y0 + c, k);
  const R3 = ring(cx, cz, R, y1 - c, k), R4 = ring(cx, cz, R - c, y1, k);
  const bead = warm ? CREAM_BEAD : BLUE_BEAD, e = 0.03;
  // Three-step read: dark navy tread shoulders and a dark bead step, the tread band in the tire's own color, and
  // lugs one step darker than the band (navy on blue, deeper sand on cream).
  const Q1 = ring(cx, cz, R - e, y0 + c + 0.008, k), Q2 = ring(cx, cz, R - e, y1 - c - 0.008, k);
  band(deep, R0, R1, SHOULDER, slope(-1));
  band(soup, R1, Q1, bead, (p) => radial(p).add(V(0, 0.6, 0)));
  band(soup, Q1, Q2, A, radial);
  band(soup, Q2, R3, bead, (p) => radial(p).add(V(0, -0.6, 0)));
  // Top shoulder: a lighter edge catch on blue tires, the dark navy shoulder on cream ones.
  if (warm) band(deep, R3, R4, SHOULDER, slope(1)); else band(blue, R3, R4, EDGE, slope(1));
  // Tread: 16 equal, aligned, slightly chamfered lugs with no tilt. Each tire's lugs sit half a
  // pitch from the tire below so the stack interlocks.
  // Lugs live in the blue mesh on every tire: the warm cream emissive would turn navy grey-mauve.
  const lug = LUG;
  for (let i = 0; i < LUGS; i++) {
    const a = ((i + 0.5 + 0.5 * t) / LUGS) * Math.PI * 2, d = V(Math.cos(a), 0, Math.sin(a));
    const p = (rad) => V(cx + d.x * rad, ym, cz + d.z * rad);
    extrude(blue, p(R - e - 0.012), p(R - e + 0.016), chamfer(0.05, 0.056, 0.006), lug, { side: V(0, 1, 0), caps: "b" });
  }
  // Dark navy bead ring filling the seam where this tire sits on the one below.
  if (t > 0) {
    // Closed profile: its lips tuck into the chamfers above and below, so no slot shows.
    const J = [[R - 0.022, y0], [R + 0.004, y0 + 0.004], [R + 0.008, y0 + 0.018], [R + 0.004, y0 + 0.032], [R - 0.012, y0 + 0.037]]
      .map(([rad, y]) => ring(cx, cz, rad, y, 0, 28));
    for (let j = 0; j < 4; j++) band(deep, J[j], J[j + 1], SEAM, (p) => radial(p).add(V(0, j < 2 ? -0.5 : 0.5, 0)));
  }
  const H0 = ring(cx, cz, r + 0.035, y1, k), H1 = ring(cx, cz, r, y1 - 0.035, k), H2 = ring(cx, cz, r, y0 + 0.02, k);
  if (top) {
    // A thin chamfered lip on the sidewall edge, then the sun line, a cream hub bevel, a deep dark
    // inner wall and a mint cap sunk inside it. Upward faces use the mid cream so they never blow out.
    const T = CREAM_TOP, Hd = y1 - 0.025, ya = Hd + 0.035;
    const l0 = ring(cx, cz, R - c - 0.012, y1 + 0.014, k), l1 = ring(cx, cz, R - c - 0.034, y1 + 0.014, k), l2 = ring(cx, cz, R - c - 0.046, y1, k);
    band(soup, R4, l0, T, slope(1)); band(soup, l0, l1, T, UP); band(soup, l1, l2, T, (p) => radial(p).negate().add(V(0, 0.5, 0)));
    const s0 = ring(cx, cz, R - 0.095, y1, k), s1 = ring(cx, cz, R - 0.125, y1, k);
    band(soup, l2, s0, T, UP); band(sunny, s0, s1, SUN, UP); band(soup, s1, H0, T, UP);
    band(cream, H0, H1, T, (p) => V(cx - p.x, 0.3, cz - p.z));
    const cap = ring(cx, cz, r, Hd, k);
    band(deep, H1, cap, SEAM, (p) => V(cx - p.x, 0, cz - p.z));
    fan(mint, cap, V(cx, ya, cz), MINT, UP);
    miniCone(cx + Math.cos(2.4) * 0.19, cz + Math.sin(2.4) * 0.19, y1);
    // Bolt ring: eight small sun bolts on the cap's slope.
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, x = cx + Math.cos(a) * 0.065, z = cz + Math.sin(a) * 0.065, y = ya - 0.035 * (0.065 / r);
      extrude(sunny, V(x, y - 0.004, z), V(x, y + 0.014, z), rect(0.018, 0.018), SUN, { side: V(Math.cos(a), 0, Math.sin(a)), caps: "b" });
    }
  } else {
    // Top sidewall: the ledge an off-centre tire above leaves exposed.
    band(soup, R4, H0, B, UP);
    band(deep, H0, H1, DEEP, (p) => V(cx - p.x, 0.3, cz - p.z));
    band(deep, H1, H2, SEAM, (p) => V(cx - p.x, 0, cz - p.z));
  }
  // Dark underside, so the wedge under a tilted tire reads as shadow, never a see-through hole.
  if (t > 0) band(deep, R0, H2, SEAM, () => V(0, -1, 0));
}

// A small sun-yellow cone with a cream stripe, standing on the top tire's sidewall.
function miniCone(x, z, y) {
  const r = (rad, yy) => ring(x, z, rad, y + yy, 0, 8), out = (p) => V(p.x - x, 0.3, p.z - z);
  const K = [r(0.032, 0), r(0.024, 0.03), r(0.019, 0.045), r(0.008, 0.075)];
  band(sunny, K[0], K[1], SUN, out); band(cream, K[1], K[2], CREAM, out); band(sunny, K[2], K[3], SUN, out);
  fan(sunny, K[3], V(x, y + 0.08, z), SUN, out);
}

// Apply matrix m to every vertex added to these soups since `marks`.
function placeSince(soups, marks, m) {
  const v = V(0, 0, 0);
  soups.forEach((s, j) => {
    for (let i = marks[j]; i < s.pos.length; i += 3) {
      v.set(s.pos[i], s.pos[i + 1], s.pos[i + 2]).applyMatrix4(m);
      s.pos[i] = v.x; s.pos[i + 1] = v.y; s.pos[i + 2] = v.z;
    }
  });
}

export function buildTires() {
  const M4 = () => new THREE.Matrix4();
  const m = M4().makeTranslation(STACK.x - STAGGER * SCALE, BASE.y - SINK * SCALE, STACK.z).multiply(M4().makeScale(SCALE, SCALE, SCALE));
  for (let i = 0; i < STACK.n; i++) {
    // Small seeded nudges and twists so the stack looks hand-piled, not machined.
    const dx = i ? rr(-0.004, 0.004) : 0, dz = i ? rr(-0.004, 0.004) : 0, k = rr(0, 1), top = i === STACK.n - 1;
    if (i > 0) {
      const [ox, oz, a] = STEPS[i - 1], p = a > 0 ? -STACK.R : STACK.R;
      m.multiply(M4().makeTranslation(ox + dx + p, PITCH, oz + dz)).multiply(M4().makeRotationZ(a)).multiply(M4().makeTranslation(-p, 0, 0));
    }
    const soups = [blue, cream, sunny, deep, mint], marks = soups.map((s) => s.pos.length);
    tire(0, 0, 0, k, i % 2 === 1, top, i);
    placeSince(soups, marks, m);
  }
}
