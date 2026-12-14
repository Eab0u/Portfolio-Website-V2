// The lever (node "lever", pivot at the base of the arm, upright at rest; rotate about z to throw it):
// a chunky sun-yellow arm with a violet collar and a big coral knob. Its slotted housing on the back deck
// and a little antenna with a glowing sun bulb are not part of the node.
import { VIOLET_DEEP, VIOLET_LIGHT, SUN, SUN_DEEP, SLOT, CORAL, GLOW_SUN } from "./palette.mjs";
import { violet, sunny, lever, knob, glowSun, V, ball, extrude, rect, chamfer, CREST, LEVER_PIVOT } from "./shared.mjs";
import { brick } from "../lib/plate.mjs";

export function buildLever() {
  const [px, py, pz] = LEVER_PIVOT;
  // Housing with a long slot along x (the throw direction) and a sun trim.
  brick(violet, V(px, CREST.y + 0.035, pz), V(0.15, 0, 0), V(0, 0.035, 0), V(0, 0, 0.09), VIOLET_DEEP);
  brick(violet, V(px, CREST.y + 0.071, pz), V(0.12, 0, 0), V(0, 0.002, 0), V(0, 0, 0.022), SLOT);
  brick(sunny, V(px, CREST.y + 0.06, pz + 0.085), V(0.15, 0, 0), V(0, 0.012, 0), V(0, 0, 0.008), SUN);
  // Node parts: arm, collar, knob.
  extrude(lever, V(px, py - 0.02, pz), V(px, py + 0.42, pz), chamfer(0.065, 0.065, 0.016), SUN);
  extrude(lever, V(px, py + 0.05, pz), V(px, py + 0.1, pz), chamfer(0.1, 0.1, 0.024), SUN_DEEP);
  ball(knob, V(px, py + 0.49, pz), 0.095, CORAL, 1.05);
  // Antenna on the left of the back deck with a glowing bulb.
  extrude(violet, V(-0.36, CREST.y, -0.22), V(-0.36, CREST.y + 0.38, -0.22), rect(0.03, 0.03), VIOLET_LIGHT);
  extrude(sunny, V(-0.36, CREST.y, -0.22), V(-0.36, CREST.y + 0.05, -0.22), chamfer(0.08, 0.08, 0.02), SUN);
  ball(glowSun, V(-0.36, CREST.y + 0.43, -0.22), 0.055, GLOW_SUN);
}
