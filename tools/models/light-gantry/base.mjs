// The two pylons: a chamfered base plate with bolts, then two stacked tiers, dark and wide below, light
// and narrower above, each with a chunky chamfered shoulder. The arch springs from the upper tier.
import { V, violet, deep, sunny, bolt, PX } from "./shared.mjs";
import { extrude, chamfer } from "../lib/extrude.mjs";
import { stack } from "../lib/plate.mjs";
import { DEEP, DEEP_ALT, TIER_DARK, TIER_LIGHT, EDGE, SHOULDER, SUN } from "./palette.mjs";

export const LOWER = { hx: 0.21, hz: 0.25, y0: 0.09, y1: 0.38, y2: 0.47 };
export const UPPER = { hx: 0.158, hz: 0.2, y0: 0.47, y1: 0.82, y2: 0.88 };

export function buildBases() {
  for (const s of [-1, 1]) {
    const x = s * PX;
    stack(deep, x, 0, [[0, 1], [0.06, 1], [0.09, 0.92]], chamfer(0.56, 0.8, 0.12), (i) => (i ? DEEP_ALT : DEEP), true);
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bolt(sunny, V(x + dx * 0.17, 0.088, dz * 0.305), V(0, 1, 0), 0.034, 0.035, SUN);
    tier(x, LOWER, TIER_DARK, SHOULDER);
    tier(x, UPPER, TIER_LIGHT, EDGE);
    ring(x, 0.5, UPPER);
  }
}

// Straight body, then a chamfered shoulder in the edge tone.
function tier(x, { hx, hz, y0, y1, y2 }, body, edge) {
  stack(violet, x, 0, [[y0, 1], [y1, 1], [y2, 0.76]], chamfer(2 * hx, 2 * hz, 0.075), (i) => (i ? edge : body));
}

function ring(x, y, { hx, hz }) {
  extrude(sunny, V(x, y - 0.028, 0), V(x, y + 0.028, 0), chamfer(2 * hx + 0.045, 2 * hz + 0.045, 0.08), SUN, { side: V(1, 0, 0), caps: "b" });
}
