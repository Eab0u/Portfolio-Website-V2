// Toppings and props: a sprig of round mint leaves, flat mint flecks on the noodle heap, and a
// pair of electric blue chopsticks resting across the rim with ice tips and sun end bands.
import { MINT, LEAF_FOLD, VEIN, FLECK, SUN_BAND, STICK, STICK_BAND } from "./palette.mjs";
import { egg, fishCake } from "./egg.mjs";
import { garnish, noodles, sticks, ringAround, extrude, circle, rr, V, UP, RIM_Y, ON_TOP, heapY } from "./shared.mjs";

// A round, fat leaf from (x, z) along azimuth a: a six-point outline folded along a raised midrib
// that sits off centre (`off` of the width), a light and a mid half, and a darker vein ridge.
function leaf(x, z, a, len, wid, off = 0.2) {
  const y = heapY(x, z) + ON_TOP + 0.07, d = V(Math.cos(a), 0.12, Math.sin(a)).normalize(), s = V(-Math.sin(a), 0, Math.cos(a));
  const b = V(x, y, z), at = (u, w, h) => b.clone().addScaledVector(d, len * u).addScaledVector(s, wid * w).addScaledVector(UP, h);
  const tip = at(1, 0, 0), m1 = at(0.3, off, 0.03), m2 = at(0.68, off * 0.6, 0.028);
  const L1 = at(0.3, 1, -0.012), L2 = at(0.68, 0.85, -0.012), R1 = at(0.3, -1, -0.012), R2 = at(0.68, -0.85, -0.012);
  const vein = at(0.5, off * 0.8, 0.046);
  [[b, m1, L1, MINT], [m1, L2, L1, MINT], [m1, m2, L2, MINT], [m2, tip, L2, MINT],
    [b, R1, m1, LEAF_FOLD], [m1, R1, R2, LEAF_FOLD], [m1, R2, m2, LEAF_FOLD], [m2, R2, tip, LEAF_FOLD], [b, tip, vein, VEIN]]
    .forEach(([p, q, r, set]) => { garnish.lit(p, q, r, set, UP); garnish.lit(p, r, q, set, V(0, -1, 0)); });
}

// A mint fleck: a small flat hexagon disc, tilted a little, lying on the noodles (both sides lit).
function fleck(x, z, r) {
  const tilt = V(rr(-0.35, 0.35), 1, rr(-0.35, 0.35)).normalize(), c = V(x, heapY(x, z) + ON_TOP + 0.03, z);
  const ring = ringAround(c, tilt, r, 6, rr(0, 1));
  for (let i = 0; i < 6; i++) {
    const p = ring[i], q = ring[(i + 1) % 6];
    garnish.lit(p, q, c, FLECK, tilt); garnish.lit(p, c, q, FLECK, tilt.clone().negate());
  }
}

// A chopstick on a chord of the rim at distance d from the center: thick end overhangs at +t.
function chopstick(ang, d, t0, t1) {
  const dir = V(Math.cos(ang), 0, Math.sin(ang)), off = V(-dir.z, 0, dir.x).multiplyScalar(d), r = 0.028;
  const at = (t, dy = 0) => off.clone().addScaledVector(dir, t).setY(RIM_Y + r + dy);
  const tipStart = t0 + 0.16, bandA = t1 - 0.16, bandB = t1 - 0.1;
  extrude(garnish, at(t0, -0.006), at(tipStart), circle(r * 0.5, 6), STICK_BAND, { caps: "a", scaleB: 1.25 });
  extrude(sticks, at(tipStart), at(bandA), circle(r * 0.62, 6), STICK, { caps: false, scaleB: 1.55 });
  extrude(noodles, at(bandA), at(bandB), circle(r * 1.02, 6), SUN_BAND, { caps: false });
  extrude(sticks, at(bandB), at(t1), circle(r * 0.96, 6), STICK, { caps: false });
  // Beveled end: a short chamfer ring narrowing to a small flat cap catches a highlight.
  extrude(sticks, at(t1), at(t1 + 0.025), circle(r * 0.96, 6), STICK, { caps: "b", scaleB: 0.6 });
}

export function buildToppings() {
  // Two mint sprigs at 1.4x: four leaves toward the back-left rim and three on the front-left,
  // so the garnish reads from every side.
  const S = 1.4;
  [[3.4, 0.26, 0.12, 0.25], [4.3, 0.25, 0.115, -0.2], [2.5, 0.22, 0.105, 0.2], [5.3, 0.2, 0.1, -0.25]]
    .forEach(([a, len, wid, off]) => leaf(-0.3, -0.24, a, len * S, wid * S, off));
  [[2.2, 0.24, 0.115, -0.22], [3.3, 0.22, 0.11, 0.22], [1.2, 0.2, 0.1, 0.2]]
    .forEach(([a, len, wid, off]) => leaf(-0.3, 0.3, a, len * S, wid * S, off));
  [[0.2, -0.28], [0.06, 0.2], [0.24, -0.3], [-0.08, -0.02]].forEach(([x, z]) => fleck(x, z, 0.06));
  egg(0.3, 0.08, 0.5);
  fishCake(0.1, 0.34, 0.3);
  // Both rest on the rim at two points, on chords that pass over the broth, clear of the nest.
  chopstick(0.35, 0.7, -0.52, 1.05);
  chopstick(0.27, 0.78, -0.4, 1.08);
}
