// Front details: the sun-yellow canopy edge, the mint light strip under it, canopy struts, and in each bay a
// coral roll-up door hanging part way down in its tracks.
import { V, box, bar, extrude, rect, violet, coral, sunny, glow, ice, ROOF, Z1, OPEN, F, BAY } from "./shared.mjs";
import { SUN, SUN_DEEP, MINT, LAVENDER, VIOLET, CORAL, CORAL_HI, CORAL_LOW, ICE_LOW } from "./palette.mjs";

export function buildCanopy() {
  const [z, y] = ROOF[3];
  bar(sunny, V(-1.76, y + 0.055, z + 0.03), V(1.76, y + 0.055, z + 0.03), 0.2, 0.12, SUN, 0.035);
  for (const s of [-1, 1]) box(sunny, Math.min(s * 1.7, s * 1.8), Math.max(s * 1.7, s * 1.8), y - 0.07, y + 0.18, z - 0.06, z + 0.11, SUN_DEEP, "BRFLTD");
  box(glow, -1.68, 1.68, y - 0.12, y - 0.01, z - 0.01, z + 0.065, MINT, "BRFLD");
  for (const x of [-1.42, 0, 1.42]) {
    extrude(violet, V(x, 1.34, Z1 + 0.08), V(x, 1.74, z - 0.08), rect(0.07, 0.07), LAVENDER, { side: V(1, 0, 0) });
    box(violet, x - 0.06, x + 0.06, 1.24, 1.42, Z1 + 0.08, Z1 + 0.13, VIOLET, "BRFLTD");
  }
}

export function buildDoors() {
  door(-BAY.x, 3);
  door(BAY.x, 4);
}

// A roll-up door with n slats showing, a sun pull bar, and a track down each side of the opening.
function door(x, n) {
  const w = BAY.hw + 0.02, z = Z1 - 0.06, h = 0.1;
  for (let i = 0; i < n; i++) {
    const y1 = OPEN - i * h;
    box(coral, x - w, x + w, y1 - h + 0.012, y1, z - 0.03, z + 0.02, i % 2 ? CORAL : CORAL_HI, "FTD");
  }
  box(coral, x - w, x + w, OPEN - n * h, OPEN, z - 0.025, z, CORAL_LOW, "BFD");
  box(sunny, x - w, x + w, OPEN - n * h - 0.05, OPEN - n * h + 0.01, z - 0.04, z + 0.04, SUN, "BFTD");
  for (const s of [-1, 1]) box(ice, x + s * 0.61 - 0.025, x + s * 0.61 + 0.025, F, OPEN, z - 0.06, z + 0.05, ICE_LOW, "RFL");
}
