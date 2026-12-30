// Inside the bays: a low divider, a mint light strip on the back wall, a tool chest and tool board on the
// left, a workbench with crates on the right, plus a floor jack and two cones on the apron.
import { V, box, extrude, circle, rect, tire, indigo, violet, coral, ice, sunny, glow, F, W, T, Z0, Z1, BAY } from "./shared.mjs";
import { VIOLET, VIOLET_ALT, LAVENDER, INDIGO_ALT, CORAL, CORAL_HI, CORAL_LOW, ICE, ICE_HI, SUN, SUN_DEEP, MINT, TIRE, TREAD } from "./palette.mjs";

const B = Z0 + T + 0.02; // face of the inner back wall

export function buildInterior() {
  box(violet, -0.05, 0.05, F, F + 0.5, B, Z1 - 0.1, VIOLET);
  box(ice, -0.07, 0.07, F + 0.48, F + 0.54, B, Z1 - 0.1, ICE_HI, "RLTD");
  for (const s of [-1, 1]) {
    const x = s * BAY.x;
    box(violet, x - 0.58, x + 0.58, F + 0.48, F + 1.1, B, B + 0.025, VIOLET_ALT, "FT");
    box(glow, x - 0.5, x + 0.5, F + 1.0, F + 1.06, B, B + 0.07, MINT, "RFLTD");
  }
  chest(-1.0);
  board(-0.62);
  bench(0.8);
  jack(-0.74, 0.28);
  for (const s of [-1, 1]) reel(s);
  cone(-1.66, 0.84);
  cone(0.0, 0.98);
}

// Tool chest: coral cabinet, three drawers with sun pulls, ice top, two feet.
function chest(x) {
  const z = B + 0.34;
  box(coral, x - 0.27, x + 0.27, F + 0.05, F + 0.56, B, z, CORAL_LOW);
  for (let i = 0; i < 3; i++) {
    const y = F + 0.09 + i * 0.155;
    box(coral, x - 0.24, x + 0.24, y, y + 0.13, z, z + 0.02, i === 1 ? CORAL : CORAL_HI, "RFLT");
    box(sunny, x - 0.12, x + 0.12, y + 0.07, y + 0.1, z + 0.02, z + 0.045, SUN, "BRFLTD");
  }
  box(ice, x - 0.3, x + 0.3, F + 0.56, F + 0.6, B, z + 0.03, ICE_HI, "BRFLTD");
}

// Three simple hand tools hanging on the light board.
function board(x) {
  const y = F + 0.92, z = B + 0.045;
  for (let i = 0; i < 3; i++) {
    const a = x + i * 0.16, l = [0.16, 0.24, 0.13][i];
    box(ice, a - 0.018, a + 0.018, y - l, y, z - 0.02, z + 0.012, ICE, "RFL");
    box(i % 2 ? sunny : coral, a - 0.035, a + 0.035, y - l - 0.07, y - l, z - 0.02, z + 0.02, i % 2 ? SUN : CORAL, "BRFLTD");
  }
}

// Workbench: ice top on lavender legs, a sun crate, a coral box and a tire leaning underneath.
function bench(x) {
  const y = F + 0.44, z = B + 0.36;
  box(ice, x - 0.5, x + 0.5, y, y + 0.06, B, z, ICE_HI, "BRFLTD");
  for (const s of [-1, 1]) box(violet, x + s * 0.44 - 0.04, x + s * 0.44 + 0.04, F, y, z - 0.1, z - 0.02, LAVENDER);
  box(indigo, x - 0.46, x + 0.46, F, y, B, B + 0.06, INDIGO_ALT, "F");
  box(sunny, x - 0.42, x - 0.12, y + 0.06, y + 0.26, B + 0.06, B + 0.27, SUN_DEEP);
  box(sunny, x - 0.44, x - 0.1, y + 0.2, y + 0.25, B + 0.04, B + 0.29, SUN, "BRFLTD");
  box(coral, x + 0.12, x + 0.38, y + 0.06, y + 0.18, B + 0.08, B + 0.26, CORAL);
  for (const s of [-1, 1]) tire(V(x + s * 0.21, F + 0.19, z - 0.09), V(0, 0, 1), 0.18, 0.14, [TREAD, TIRE, [coral, CORAL_HI]]);
}

// Hose reel on the inner side wall: a coral drum with a sun hub on a pale backing plate.
function reel(s) {
  const x = s * (W - T - 0.02), at = (d) => V(x - s * d, F + 0.72, 0.1);
  box(violet, Math.min(x, x - s * 0.03), Math.max(x, x - s * 0.03), F + 0.46, F + 0.98, -0.16, 0.36, LAVENDER, s > 0 ? "LFBTD" : "RFBTD");
  extrude(coral, at(0.03), at(0.13), circle(0.19, 8), CORAL, { caps: "b" });
  extrude(sunny, at(0.13), at(0.17), circle(0.08, 6), SUN, { caps: "b" });
}

// Low floor jack on the left bay floor: violet frame, sun saddle, coral handle.
function jack(x, z) {
  box(violet, x - 0.13, x + 0.13, F + 0.04, F + 0.12, z - 0.24, z + 0.2, LAVENDER, "BRFLTD");
  extrude(sunny, V(x, F + 0.12, z - 0.12), V(x, F + 0.2, z - 0.12), circle(0.09, 6), SUN);
  extrude(coral, V(x, F + 0.1, z + 0.16), V(x, F + 0.46, z + 0.42), rect(0.035, 0.035), CORAL_HI, { side: V(1, 0, 0) });
}

// Traffic cone: square foot, coral body with one pale band.
function cone(x, z) {
  box(coral, x - 0.1, x + 0.1, F, F + 0.035, z - 0.1, z + 0.1, CORAL_LOW);
  const seg = (y0, y1, r0, r1, soup, set, caps) => extrude(soup, V(x, F + y0, z), V(x, F + y1, z), circle(r0, 5), set, { scaleB: r1 / r0, caps });
  seg(0.035, 0.12, 0.08, 0.06, coral, CORAL, false);
  seg(0.12, 0.19, 0.06, 0.043, ice, ICE_HI, false);
  seg(0.19, 0.29, 0.043, 0.02, coral, CORAL_HI, "b");
}
