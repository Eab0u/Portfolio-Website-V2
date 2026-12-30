// Outside walls. Right: a two-row tire rack under a wide window. Left: a coral side door with a step, lamp
// and a small awning, next to an air tank. Rear: two windows, a downpipe, a crate and a tire pile.
import { V, box, extrude, circle, rect, tire, violet, coral, ice, sunny, glass, glow, F, W, Z0, ROOF } from "./shared.mjs";
import { VIOLET, VIOLET_ALT, LAVENDER, CORAL, CORAL_HI, CORAL_LOW, ICE_HI, ICE_LOW, SUN, SUN_DEEP, GLASS, GLASS_HI, MINT, TIRE, TREAD } from "./palette.mjs";

export function buildSides() {
  rack();
  sideWindow();
  sideDoor();
  tank();
}

function rack() {
  const x0 = W + 0.07, x1 = W + 0.33, z0 = -0.62, z1 = 0.42;
  for (const z of [z0, z1]) for (const x of [x0 + 0.02, x1]) box(violet, x - 0.025, x + 0.025, F, F + 0.84, z - 0.025, z + 0.025, LAVENDER);
  for (const y of [F + 0.07, F + 0.52]) {
    for (const x of [x0 + 0.05, x1 - 0.02]) box(violet, x - 0.02, x + 0.02, y, y + 0.045, z0, z1, VIOLET_ALT, "BRFLTD");
    for (const [i, z] of [-0.36, 0.12].entries()) tire(V(W + 0.21, y + 0.225, z), V(1, 0, 0), 0.215, 0.2, [TREAD, TIRE, i ? [coral, CORAL_HI] : [sunny, SUN], [ice, ICE_HI]]);
  }
}

function sideWindow() {
  const x = W + 0.03, z0 = -0.5, z1 = 0.4, y0 = 1.24, y1 = 1.56;
  box(violet, W, x + 0.02, y0, y1, z0, z1, VIOLET, "BRFLTD");
  for (const [i, z] of [z0 + 0.04, -0.2, 0.09].entries()) box(glass, x, x + 0.035, y0 + 0.045, y1 - 0.045, z, z + 0.255, i % 2 ? GLASS_HI : GLASS, "RT");
}

function sideDoor() {
  const x = -W, z = 0.18;
  box(violet, x - 0.05, x, F, F + 0.98, z - 0.27, z + 0.27, VIOLET);
  box(coral, x - 0.075, x, F + 0.02, F + 0.93, z - 0.22, z + 0.22, CORAL);
  box(coral, x - 0.095, x, F + 0.1, F + 0.4, z - 0.15, z + 0.15, CORAL_HI, "BRFLTD");
  box(glass, x - 0.095, x, F + 0.52, F + 0.83, z - 0.15, z + 0.15, GLASS_HI, "BRFLTD");
  box(sunny, x - 0.12, x, F + 0.44, F + 0.48, z + 0.1, z + 0.18, SUN, "BRFLTD");
  box(violet, x - 0.3, x, F - 0.01, F + 0.05, z - 0.27, z + 0.27, LAVENDER);
  // Awning: a tilted sun slab; lamp above it.
  extrude(sunny, V(x, F + 1.1, z), V(x - 0.3, F + 1.0, z), rect(0.62, 0.045), SUN, { side: V(0, 0, 1) });
  box(violet, x - 0.1, x, F + 1.2, F + 1.27, z - 0.06, z + 0.06, VIOLET, "BRFLTD");
  box(glow, x - 0.14, x - 0.04, F + 1.14, F + 1.2, z - 0.05, z + 0.05, MINT, "BRFLTD");
}

// Air tank lying along the wall on two feet, with a pale band and a sun valve.
function tank() {
  const x = -W - 0.23, y = F + 0.27, a = -0.62, b = -0.22, r = 0.17;
  const seg = (z0, z1, r0, r1, soup, set, caps = "b") => extrude(soup, V(x, y, z0), V(x, y, z1), circle(r0, 8), set, { caps, scaleB: r1 / r0 });
  seg(a, a - 0.07, r, 0.09, violet, VIOLET_ALT);
  seg(b, b + 0.07, r, 0.09, violet, VIOLET_ALT);
  seg(a, b, r, r, violet, LAVENDER, false);
  seg(-0.47, -0.37, r + 0.015, r + 0.015, coral, CORAL, true);
  for (const z of [a + 0.06, b - 0.06]) box(violet, x - 0.12, x + 0.12, F, F + 0.13, z - 0.03, z + 0.03, VIOLET);
  extrude(sunny, V(x, y + r - 0.02, -0.28), V(x, y + r + 0.1, -0.28), circle(0.035, 5), SUN);
}

export function buildRear() {
  for (const x of [-0.75, 0.75]) {
    box(violet, x - 0.37, x + 0.37, 0.92, 1.4, Z0 - 0.05, Z0, VIOLET, "BRFLTD");
    for (const s of [-1, 1]) box(glass, x + s * 0.165 - 0.145, x + s * 0.165 + 0.145, 0.98, 1.34, Z0 - 0.07, Z0, s > 0 ? GLASS : GLASS_HI, "BRLT");
    box(ice, x - 0.42, x + 0.42, 0.88, 0.93, Z0 - 0.12, Z0, ICE_HI, "BRLTD");
  }
  // Downpipe from the gutter.
  const px = 1.32, z = Z0 - 0.09;
  extrude(coral, V(px, F, z), V(px, 1.48, z), circle(0.045, 6), CORAL_HI);
  extrude(coral, V(px, 1.48, z), V(px, ROOF[0][1], ROOF[0][0] - 0.02), circle(0.045, 6), CORAL_HI);
  for (const y of [0.55, 1.1]) box(ice, px - 0.065, px + 0.065, y, y + 0.05, z - 0.06, Z0, ICE_LOW, "BRFLTD");
  // Tire pile and a crate.
  const sets = (rim) => [TREAD, TIRE, rim];
  tire(V(-0.1, F + 0.08, -0.93), V(0, 1, 0), 0.2, 0.16, sets([coral, CORAL_HI]));
  tire(V(-0.07, F + 0.24, -0.92), V(0, 1, 0), 0.2, 0.16, sets([sunny, SUN]));
  box(sunny, 0.35, 0.68, F, F + 0.27, -1.03, -0.76, SUN_DEEP);
  box(sunny, 0.33, 0.7, F + 0.19, F + 0.25, -1.05, -0.74, SUN, "BRFLTD");
  box(coral, -1.2, -0.86, F, F + 0.22, -1.0, -0.76, CORAL_LOW);
  box(coral, -1.23, -0.83, F + 0.16, F + 0.21, -1.02, -0.74, CORAL_HI, "BRFLTD");
}
