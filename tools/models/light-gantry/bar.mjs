// The light bar: a straight chamfered beam between the pylons, hung from the arch by a zigzag truss, with
// a gusset plate where it meets each pylon.
import { V, violet, deep, sunny, bolt, BAR_Y } from "./shared.mjs";
import { extrude, chamfer, rect } from "../lib/extrude.mjs";
import { DEEP_ALT, TIER_DARK, TIER_LIGHT, SUN } from "./palette.mjs";

// Truss nodes along x: bar joints and arch joints ([x, y] just inside the arch section).
const LOW = [-0.96, -0.58, -0.19, 0.19, 0.58, 0.96], HIGH = [[-0.77, 1.42], [-0.385, 1.5], [0, 1.52], [0.385, 1.5], [0.77, 1.42]];

export function buildBar() {
  extrude(deep, V(-1.2, BAR_Y, 0), V(1.2, BAR_Y, 0), chamfer(0.17, 0.15, 0.035), DEEP_ALT, { side: V(0, 1, 0), caps: false });
  HIGH.forEach(([x, y], i) => {
    for (const lx of [LOW[i], LOW[i + 1]]) extrude(violet, V(lx, BAR_Y + 0.06, 0), V(x, y, 0), rect(0.055, 0.05), TIER_LIGHT, { side: V(0, 0, 1), caps: false });
  });
  for (const s of [-1, 1]) gusset(s);
}

// A triangular plate in the corner under the bar.
function gusset(s) {
  const c = [1.06, 0.98], pts = [[1.18, 1.02], [0.94, 1.02], [1.16, 0.82]].map(([x, y]) => [s * (x - c[0]), y - c[1]]);
  extrude(violet, V(s * c[0], c[1], -0.05), V(s * c[0], c[1], 0.05), pts, TIER_DARK, { side: V(1, 0, 0) });
  bolt(sunny, V(s * 1.1, 0.97, 0.05), V(0, 0, 1), 0.026, 0.02, SUN);
}
