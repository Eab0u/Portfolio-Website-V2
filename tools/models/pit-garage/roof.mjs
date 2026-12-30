// Violet roof: ribbed panels over a rear slope, a front slope and the flatter canopy, coral barge boards on
// both ends, an ice ridge cap and gutter. On top: two skylights, a vent cowl and a mast with a pennant.
import { V, quad, box, bar, prism, extrude, circle, violet, coral, ice, glass, sunny, glow, ROOF, RT, under } from "./shared.mjs";
import { VIOLET, VIOLET_ALT, LAVENDER, INDIGO, CORAL, CORAL_HI, CORAL_LOW, ICE_HI, ICE_LOW, GLASS, GLASS_HI, SUN, MINT } from "./palette.mjs";

const HW = 1.66, N = 8;

// A slab lying on the roof from z = a to z = b, between heights h0 and h1 above the roof underside.
const onSlope = (soup, x0, x1, a, b, h0, h1, set) => prism(soup, x0, x1, [[a, under(a) + h0], [b, under(b) + h0], [b, under(b) + h1], [a, under(a) + h1]], set);

// Standing seam: a low ridge with only its top and two flanks (the roof hides the rest).
function rib(x, za, zb) {
  const p = (dx, z, h) => V(x + dx, under(z) + h, z), lo = RT, hi = RT + 0.04, w = 0.022;
  quad(violet, p(-w, za, hi), p(w, za, hi), p(w, zb, hi), p(-w, zb, hi), LAVENDER, V(0, 1, 0));
  for (const s of [-w, w]) quad(violet, p(s, za, lo), p(s, za, hi), p(s, zb, hi), p(s, zb, lo), LAVENDER, V(s, 0, 0));
}

export function buildRoof() {
  const step = (HW * 2) / N;
  for (let s = 0; s < 3; s++) {
    const [[za, ya], [zb, yb]] = [ROOF[s], ROOF[s + 1]];
    quad(violet, V(-HW, ya, za), V(HW, ya, za), V(HW, yb, zb), V(-HW, yb, zb), INDIGO, V(0, -1, 0));
    for (let i = 0; i < N; i++) {
      const x0 = -HW + i * step, x1 = x0 + step;
      quad(violet, V(x0, ya + RT, za), V(x1, ya + RT, za), V(x1, yb + RT, zb), V(x0, yb + RT, zb), (i + s) % 2 ? VIOLET : VIOLET_ALT, V(0, 1, 0));
      if (i) rib(x0, za, zb);
    }
    for (const e of [-1, 1]) onSlope(coral, Math.min(e * HW, e * (HW + 0.08)), Math.max(e * HW, e * (HW + 0.08)), za, zb, -0.05, RT + 0.05, s === 2 ? CORAL_HI : CORAL);
  }
  const [rz, ry] = ROOF[1], [gz, gy] = ROOF[0];
  prism(ice, -HW - 0.1, HW + 0.1, [[rz - 0.13, ry + 0.02], [rz + 0.13, ry + 0.04], [rz + 0.09, ry + RT + 0.05], [rz, ry + RT + 0.09], [rz - 0.09, ry + RT + 0.04]], ICE_HI);
  bar(ice, V(-HW - 0.12, gy + 0.05, gz - 0.03), V(HW + 0.12, gy + 0.05, gz - 0.03), 0.13, 0.1, ICE_LOW);
}

export function buildRoofProps() {
  for (const s of [-1, 1]) {
    const x = s * 0.62;
    onSlope(ice, x - 0.3, x + 0.3, 0.1, 0.5, RT, RT + 0.06, ICE_LOW);
    onSlope(glass, x - 0.25, x - 0.015, 0.14, 0.46, RT, RT + 0.075, GLASS_HI);
    onSlope(glass, x + 0.015, x + 0.25, 0.14, 0.46, RT, RT + 0.075, GLASS);
  }
  // Vent cowl on the rear slope: coral neck, louver gap, wide pale cap.
  const vx = -0.95, vz = -0.42, y = under(vz);
  box(coral, vx - 0.15, vx + 0.15, y, y + 0.42, vz - 0.13, vz + 0.13, CORAL_LOW);
  box(coral, vx - 0.18, vx + 0.18, y + 0.36, y + 0.41, vz - 0.16, vz + 0.16, CORAL_HI, "BRFLTD");
  box(violet, vx - 0.11, vx + 0.11, y + 0.41, y + 0.48, vz - 0.09, vz + 0.09, INDIGO);
  extrude(ice, V(vx, y + 0.47, vz), V(vx, y + 0.57, vz), circle(0.27, 4, 0.5), ICE_HI, { scaleB: 0.45, side: V(1, 0, 0) });
  // Mast with a plain two-tone pennant and a mint tip.
  const mx = 1.2, mz = -0.45, my = under(mz);
  extrude(ice, V(mx, my, mz), V(mx, my + 0.62, mz), circle(0.022, 5), ICE_LOW);
  extrude(sunny, V(mx, my + 0.05, mz), V(mx, my + 0.17, mz), circle(0.06, 6), SUN, { scaleB: 0.6 });
  extrude(glow, V(mx, my + 0.62, mz), V(mx, my + 0.68, mz), circle(0.035, 5), MINT, { scaleB: 0.5 });
  prism3(mx, my + 0.58, mz);
}

// Pennant: a thin tapering wedge in two coral values, solid from both sides.
function prism3(x, y, z) {
  const P0 = [V(x, y, z), V(x, y - 0.26, z)], P1 = [V(x - 0.24, y - 0.05, z + 0.05), V(x - 0.24, y - 0.23, z + 0.05)], tip = V(x - 0.46, y - 0.15, z);
  for (const d of [1, -1]) {
    quad(coral, P0[0], P0[1], P1[1], P1[0], CORAL, V(0, 0, d));
    coral.lit(P1[0], P1[1], tip, CORAL_HI, V(0, 0, d));
  }
}
