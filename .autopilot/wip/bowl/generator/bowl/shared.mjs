// Bowl-only soups (one per material), the seeded random stream and the shared layout.
// Generic helpers come from tools/models/lib/.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { CORAL, CORAL_ALT, CORAL_DEEP, CREAM, CREAM_TOP, NOODLE, NOODLE_TOP, NOODLE_ALT, NOODLE_ALT_TOP } from "./palette.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround } from "../lib/shapes.mjs";
import { extrude, circle } from "../lib/extrude.mjs";
export { rr, V, band, fan, ringAround, extrude, circle };

setSeed(20261204);
// Bowl body: faces that land on a coral shade step go to bellyShade, its own garnet-glow mesh.
export const bellyShade = new Soup();
const SHADES = new Set([CORAL[2], CORAL_ALT[2], CORAL_DEEP[2]]);
class SplitSoup extends Soup {
  tri(a, b, c, color, out) { return SHADES.has(color) ? bellyShade.tri(a, b, c, color, out) : super.tri(a, b, c, color, out); }
}
export const body = new SplitSoup();
// Upward faces of the cream lip and the noodles get the ramp's light step, so the sun catches them.
export const cream = new Soup(new Map([[CREAM, CREAM_TOP]]));
export const noodles = new Soup(new Map([[NOODLE, NOODLE_TOP], [NOODLE_ALT, NOODLE_ALT_TOP]]));
export const garnish = new Soup();
// Broth and nest dome: their own mesh with a weak glow, so they stay a value step below the noodles.
export const broth = new Soup();
export const sticks = new Soup();
// Egg white: own mesh with a soft sun glow, so its shade side stays cream instead of grey.
export const egg = new Soup();
export const yolk = new Soup();
export const UP = V(0, 1, 0);

// Layout: the bowl sits on y = 0, rim top at RIM_Y. The broth surface is at BROTH_Y and the
// noodle nest is a dome of radius HEAP_R rising to HEAP_TOP in the middle.
export const N = 16, RIM_Y = 0.645, BROTH_Y = 0.47, HEAP_R = 0.74, HEAP_TOP = 0.83, STRAND_R = 0.032;
// Height of the top of the noodle strands above the nest dome (garnish sits on this).
export const ON_TOP = STRAND_R * 1.9;
export function heapY(x, z) {
  const t = Math.min(1, Math.hypot(x, z) / HEAP_R);
  return BROTH_Y - 0.01 + (HEAP_TOP - BROTH_Y) * Math.pow(1 - t * t, 1.2);
}
// A ring of N points on the bowl axis at radius r and height y, phase k.
export const ring = (r, y, k = 0) => ringAround(V(0, y, 0), UP, r, N, k);
