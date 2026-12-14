// Legs and ground: four chunky tapered violet legs with sun cuffs and wide feet, sun cross bars, a coral
// cable curling from the back to the ground, on a grass mound with tufts, daisies and pebbles.
import { VIOLET, VIOLET_DEEP, SUN, MINT, CORAL, GRASS, GRASS_ALT, GRASS_DEEP, PETAL, PEBBLE } from "./palette.mjs";
import { violet, sunny, coral, grass, glowSun, glass, V, ball, extrude, chamfer, rect, W, BOTTOM, BACK_Z } from "./shared.mjs";
import { brick } from "../lib/plate.mjs";
import { mound, tuft, flower, pebble } from "../lib/flora.mjs";

const LEGS = [[-1, 0.24], [1, 0.24], [-1, -0.2], [1, -0.2]];

export function buildLegs() {
  for (const [sx, z] of LEGS) {
    const top = V(sx * (W - 0.12), BOTTOM + 0.02, z), foot = V(sx * (W - 0.04), 0.06, z * 1.25);
    extrude(violet, foot, top, chamfer(0.16, 0.16, 0.04), VIOLET, { scaleB: 0.8 });
    const cuff = foot.clone().lerp(top, 0.18);
    extrude(sunny, cuff, foot.clone().lerp(top, 0.27), chamfer(0.185, 0.185, 0.045), SUN);
    brick(violet, V(foot.x, 0.035, foot.z), V(0.11, 0, 0), V(0, 0.035, 0), V(0, 0, 0.11), VIOLET_DEEP);
    // Mint rivet dots on the front and outer faces of each cuff.
    const cm = cuff.clone().lerp(foot.clone().lerp(top, 0.27), 0.5);
    ball(glass, cm.clone().add(V(0, 0, 0.095)), 0.02, MINT); ball(glass, cm.clone().add(V(sx * 0.095, 0, 0)), 0.02, MINT);
  }
  // Cross bars between the front legs and the back legs.
  for (const z of [0.27, -0.23]) brick(sunny, V(0, 0.34, z), V(W - 0.08, 0, 0), V(0, 0.025, 0), V(0, 0, 0.025), SUN);
  // Cable: from a sun port on the back, curling down to the ground and away.
  brick(sunny, V(0.2, 0.9, BACK_Z - 0.02), V(0.04, 0, 0), V(0, 0.04, 0), V(0, 0, 0.02), SUN);
  const pts = [[0.2, 0.9, BACK_Z - 0.03], [0.24, 0.7, BACK_Z - 0.14], [0.3, 0.35, BACK_Z - 0.22], [0.36, 0.08, BACK_Z - 0.3], [0.55, 0.06, BACK_Z - 0.42], [0.72, 0.07, BACK_Z - 0.3]];
  for (let i = 0; i < pts.length - 1; i++) extrude(coral, V(...pts[i]), V(...pts[i + 1]), rect(0.05, 0.05), CORAL);
  // A sun collar and a chunky coral plug at the far end of the cable.
  extrude(sunny, V(0.66, 0.07, BACK_Z - 0.34), V(0.7, 0.07, BACK_Z - 0.31), chamfer(0.08, 0.08, 0.02), SUN);
  extrude(coral, V(0.7, 0.07, BACK_Z - 0.31), V(0.8, 0.07, BACK_Z - 0.23), chamfer(0.1, 0.1, 0.025), CORAL);
  for (const [x, z, s] of [[-0.75, 0.35, 0.2], [0.7, 0.42, 0.18], [-0.6, -0.55, 0.19], [0.1, 0.75, 0.16], [-0.85, -0.1, 0.17]]) tuft(grass, x, z, s, [GRASS, GRASS_ALT], 0);
  flower([grass, sunny, glowSun], -0.62, 0.55, 0.22, [GRASS, PETAL, SUN], 0.085, 0);
  flower([grass, sunny, coral], 0.72, 0.2, 0.18, [GRASS, PETAL, CORAL], 0.075);
  pebble(violet, 0.5, 0.62, 0.06, PEBBLE); pebble(violet, -0.82, 0.3, 0.05, PEBBLE);
}
