// Small touches on the upper pylon tiers: a switch box with a sun button on the right front, and two
// chunky vent blocks on the left back.
import { V, deep, pale, sunny, cube, bolt, PX } from "./shared.mjs";
import { UPPER } from "./base.mjs";
import { DEEP_ALT, PALE, PALE_LOW, SUN } from "./palette.mjs";

export function buildDetails() {
  const z = UPPER.hz;
  cube(pale, PX, 0.68, z + 0.015, 0.075, 0.1, 0.035, PALE);
  cube(deep, PX, 0.66, z + 0.052, 0.048, 0.055, 0.006, DEEP_ALT);
  bolt(sunny, V(PX, 0.745, z + 0.045), V(0, 0, 1), 0.022, 0.02, SUN);
  for (const y of [0.61, 0.74]) cube(pale, -PX, y, -z - 0.015, 0.08, 0.04, 0.035, PALE_LOW);
}
