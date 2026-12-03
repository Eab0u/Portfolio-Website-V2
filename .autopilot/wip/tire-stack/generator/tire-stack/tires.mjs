// Stack of four chunky tires lying flat: a faceted tread ring ringed by 16 low chevron lugs
// in a recessed mid-value band,
// darker bead chamfers top and bottom, a flat sidewall on top and a deep
// blue hub hole. Tires alternate electric blue and warm cream; the top tire carries a thin sun
// line on its sidewall, a chamfered lip, a cream hub lip and a mint hub cap with a sun bolt ring,
// and leans a little.
import * as THREE from "three";
import { BLUE, BLUE_ALT, BLUE_BEAD, BLUE_MID, CREAM, CREAM_ALT, CREAM_BEAD, CREAM_LUG, SAND_MID, SUN, DEEP, MINT } from "./palette.mjs";
import { blue, cream, sunny, deep, mint, band, fan, extrude, rect, rr, V, STACK, BASE } from "./shared.mjs";

const N = 14, LUGS = 16;
const PITCH = STACK.h - 0.02; // adjacent tires overlap by 0.02
// Ring of radius r at height y around (cx, cz), phase k.
const ring = (cx, cz, r, y, k) => Array.from({ length: N }, (_, i) => {
  const a = ((i + k) / N) * Math.PI * 2;
  return V(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r);
});

function tire(cx, cz, y0, k, warm, top, t) {
  const { R, r, h } = STACK, c = 0.035, y1 = y0 + h, ym = y0 + h / 2;
  const soup = warm ? cream : blue, A = warm ? CREAM : BLUE, B = warm ? CREAM_ALT : BLUE_ALT;
  const radial = (p) => V(p.x - cx, 0, p.z - cz), UP = () => V(0, 1, 0);
  const slope = (sy) => (p) => radial(p).add(V(0, sy * 0.25, 0));
  const R0 = ring(cx, cz, R - c, y0, k), R1 = ring(cx, cz, R, y0 + c, k);
  const R3 = ring(cx, cz, R, y1 - c, k), R4 = ring(cx, cz, R - c, y1, k);
  const bead = warm ? CREAM_BEAD : BLUE_BEAD, mid = warm ? SAND_MID : BLUE_MID, e = 0.03;
  // Three-step read: a dark bead chamfer and step, a recessed mid-value band, light lugs in it.
  const Q1 = ring(cx, cz, R - e, y0 + c + 0.008, k), Q2 = ring(cx, cz, R - e, y1 - c - 0.008, k);
  band(soup, R0, R1, bead, slope(-1));
  band(soup, R1, Q1, bead, (p) => radial(p).add(V(0, -0.6, 0)));
  band(soup, Q1, Q2, mid, radial);
  band(soup, Q2, R3, bead, (p) => radial(p).add(V(0, 0.6, 0)));
  band(soup, R3, R4, bead, slope(1));
  // Tread: 16 low chevron lugs slanted +-15 degrees, tall ones stay inside the band, short ones almost
  // flush. Each tire's lugs sit half a pitch from the tire below so the stack interlocks.
  const lug = warm ? CREAM_LUG : A;
  for (let i = 0; i < LUGS; i++) {
    const a = ((i + 0.5 + 0.5 * t) / LUGS) * Math.PI * 2, d = V(Math.cos(a), 0, Math.sin(a)), big = i % 2 === 0;
    const p = (rad) => V(cx + d.x * rad, ym, cz + d.z * rad), sl = (big ? 1 : -1) * 0.26;
    const side = V(0, Math.cos(sl), 0).addScaledVector(V(-d.z, 0, d.x), Math.sin(sl));
    extrude(soup, p(R - e - 0.015), p(R - e + (big ? 0.02 : 0.008)), rect(big ? 0.064 : 0.05, 0.075), lug, { side, caps: "b" });
  }
  const H0 = ring(cx, cz, r + 0.035, y1, k), H1 = ring(cx, cz, r, y1 - 0.035, k), H2 = ring(cx, cz, r, y0 + 0.02, k);
  if (top) {
    // A thin chamfered lip on the sidewall edge, then the sun line, a cream hub lip and a mint cap.
    const l0 = ring(cx, cz, R - c - 0.012, y1 + 0.014, k), l1 = ring(cx, cz, R - c - 0.034, y1 + 0.014, k), l2 = ring(cx, cz, R - c - 0.046, y1, k);
    band(soup, R4, l0, B, slope(1)); band(soup, l0, l1, A, UP); band(soup, l1, l2, B, (p) => radial(p).negate().add(V(0, 0.5, 0)));
    const s0 = ring(cx, cz, R - 0.095, y1, k), s1 = ring(cx, cz, R - 0.125, y1, k);
    band(soup, l2, s0, A, UP); band(sunny, s0, s1, SUN, UP); band(soup, s1, H0, A, UP);
    band(cream, H0, H1, CREAM, (p) => V(cx - p.x, 0.3, cz - p.z));
    const cap = ring(cx, cz, r - 0.005, y1 - 0.035, k);
    fan(mint, cap, V(cx, y1, cz), MINT, UP);
    // Bolt ring: eight small sun bolts on the cap's slope.
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2, x = cx + Math.cos(a) * 0.065, z = cz + Math.sin(a) * 0.065, y = y1 - 0.035 * (0.065 / (r - 0.005));
      extrude(sunny, V(x, y - 0.004, z), V(x, y + 0.014, z), rect(0.018, 0.018), SUN, { side: V(Math.cos(a), 0, Math.sin(a)), caps: "b" });
    }
  } else {
    band(soup, R4, H0, A, UP);
    band(deep, H0, H1, DEEP, (p) => V(cx - p.x, 0.3, cz - p.z));
  }
  band(deep, H1, H2, DEEP, (p) => V(cx - p.x, 0, cz - p.z));
}

// Rotate every vertex added to these soups since `marks` about a horizontal axis through `pivot`.
function tiltSince(soups, marks, pivot, axis, angle) {
  const q = new THREE.Quaternion().setFromAxisAngle(axis, angle), v = V(0, 0, 0);
  soups.forEach((s, j) => {
    for (let i = marks[j]; i < s.pos.length; i += 3) {
      v.set(s.pos[i], s.pos[i + 1], s.pos[i + 2]).sub(pivot).applyQuaternion(q).add(pivot);
      s.pos[i] = v.x; s.pos[i + 1] = v.y; s.pos[i + 2] = v.z;
    }
  });
}

export function buildTires() {
  for (let i = 0; i < STACK.n; i++) {
    // Small seeded offsets and twists so the stack looks hand-piled, not machined.
    const dx = i ? rr(-0.025, 0.025) : 0, dz = i ? rr(-0.025, 0.025) : 0, k = rr(0, 1), top = i === STACK.n - 1;
    const soups = [blue, cream, sunny, deep, mint], marks = soups.map((s) => s.pos.length);
    const cx = STACK.x + dx + (top ? 0.03 : 0), cz = STACK.z + dz, y0 = BASE.y + i * PITCH;
    tire(cx, cz, y0, k, i % 2 === 1, top, i);
    // The top tire leans about 5 degrees, resting on its edge toward -x, for a playful tilt.
    if (top) tiltSince(soups, marks, V(cx - STACK.R, y0, cz), V(0, 0, 1), 0.09);
  }
}
