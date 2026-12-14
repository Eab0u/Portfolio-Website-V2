// Things that hang under the island: fused coral stalactites in three clear sizes (big ones near the
// tip, medium ones off the middle tiers, small teeth under the ice-teal band) and glowing crystal
// drips under the coral earth band.
import { GARNET, SPIKE, PEACH, CRYSTAL, SUN } from "./palette.mjs";
import { crystal } from "./crystals.mjs";
import { bodyR, leanX } from "./underside.mjs";
import { S, V, rr } from "./shared.mjs";

// Hexagonal stalactite: root ring buried in the rock at (r, a, y0), garnet root, coral body, peach point.
function spike(a, r, y0, rad, len, lean = 1.08, drip = false, dx = 0) {
  const c = V(Math.cos(a) * r + dx, y0, Math.sin(a) * r), tip = V((c.x - dx) * lean + dx, y0 - len, c.z * lean);
  const ring = (f, k) => Array.from({ length: 6 }, (_, i) => {
    const t = (i / 6) * Math.PI * 2 + a, cc = c.clone().lerp(tip, f);
    return V(cc.x + Math.cos(t) * rad * k, cc.y, cc.z + Math.sin(t) * rad * k);
  });
  const r0 = ring(0, 1), r1 = ring(0.3, 0.78), r2 = ring(0.62, 0.45), out = (p) => V(p.x - c.x, -0.15, p.z - c.z);
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    S.earth.lit(r0[i], r0[j], r1[j], GARNET, out(r0[i])); S.earth.lit(r0[i], r1[j], r1[i], GARNET, out(r0[i]));
    S.earth.lit(r1[i], r1[j], r2[j], SPIKE, out(r1[i])); S.earth.lit(r1[i], r2[j], r2[i], SPIKE, out(r1[i]));
    S.earth.lit(r2[i], r2[j], tip, PEACH, out(r2[i]));
  }
  // A small warm glow point where the peach tip starts (on spikes thick enough to show it).
  if (rad >= 0.2) {
    const m = c.clone().lerp(tip, 0.62), e = rad * 0.28, o = V(Math.cos(a) * rad * 0.46, 0, Math.sin(a) * rad * 0.46).add(m);
    S.lamp.tri(o.clone().add(V(0, e, 0)), o.clone().add(V(-Math.sin(a) * e, -e * 0.6, Math.cos(a) * e)), o.clone().add(V(Math.sin(a) * e, -e * 0.6, -Math.cos(a) * e)), SUN, V(Math.cos(a), 0, Math.sin(a)));
  }
  // A small glowing crystal hanging from the point of the big ones.
  if (drip) crystal(S.glow, tip.clone().add(V(0, 0.12, 0)), V(0, -1, 0), rad * 0.16, 0.42, CRYSTAL, 0.1);
}

// A spike whose root sits fully inside the taper at height y (bodyR), following its off-axis bend.
const seat = (a, y, rad, len, lean, drip) => spike(a, bodyR(y) - rad - 0.15, y, rad, len, lean, drip, leanX(y));

export function buildSpikes() {
  // Central cluster under the cone: one hero spike, mid spikes at about 55% of it, short ones at 25%.
  [[0.3, 0.6, 5.0], [1.25, 1.05, 2.9], [2.2, 0.95, 1.25], [3.05, 1.1, 2.75], [3.95, 0.9, 1.3], [4.85, 1.05, 2.8], [5.7, 1.1, 1.2]].forEach(([a, r, len], k) =>
    spike(a, r, -8.1, k ? rr(0.42, 0.5) : 0.55, len, 1.15, k % 3 === 0, leanX(-8.1)));
  // Lower slope, under the orange chunks, off the upper body, and teeth under the teal lenses.
  [[0.9, 2.2], [1.8, 1.4], [3.4, 1.9], [4.3, 1.2], [5.1, 2.5], [6.0, 1.6]].forEach(([a, len], k) => seat(a, -7.1, 0.3, len, 1.25, k % 2 === 0));
  for (let k = 0; k < 10; k++) seat(k * 0.628 + 0.6, -5.9, rr(0.3, 0.36), [1.1, 2.2, 1.5, 1.8, 1.2, 2.4, 1.4, 1.9, 1.1, 1.6][k], 1.08, k % 4 === 1);
  for (let k = 0; k < 10; k++) seat(k * 0.628 + 0.1, -3.45, rr(0.24, 0.28), rr(0.9, 1.4), 1.05, false);
  for (let k = 0; k < 16; k++) if (k % 4 !== 1) spike(k * 0.393 + 0.2 + rr(-0.08, 0.08), 6.86, -1.3, rr(0.1, 0.14), rr(0.45, 0.75), 1.01);
}

// Crystal drips: small glowing crystals hanging point-down under the coral earth band, in pairs.
export function buildDrips() {
  for (let k = 0; k < 14; k++) {
    const a = k * 0.449 + 0.15 + rr(-0.1, 0.1), out = V(Math.cos(a), 0, Math.sin(a));
    const base = out.clone().multiplyScalar(7.05).setY(-0.9), down = V(0, -1, 0).addScaledVector(out, 0.25);
    crystal(S.glow, base, down, 0.07, k % 3 ? rr(0.35, 0.5) : rr(0.6, 0.8), CRYSTAL, 0.12);
    crystal(S.glow, base.clone().add(V(-out.z * 0.12, 0.02, out.x * 0.12)), down.clone().add(V(-out.z * 0.3, 0, out.x * 0.3)), 0.045, 0.25, CRYSTAL, 0.1);
  }
}
