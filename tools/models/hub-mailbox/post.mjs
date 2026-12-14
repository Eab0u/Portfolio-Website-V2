// The post: a chamfered honey-wood post with a plum foot collar and a coral band, a wood shelf on top
// and two angled braces under the shelf, on a grass mound with tufts, flowers and pebbles.
import { WOOD, WOOD_DEEP, SHAFT, CORAL, GARNET, MINT, UNDER, GRASS, GRASS_ALT, GRASS_DEEP, PETAL, PETAL_CORAL, SUN, PEBBLE } from "./palette.mjs";
import { wood, shaft, bird, garnet, cream, sunny, grass, V, chamfer, extrude, POST_TOP, BOX } from "./shared.mjs";
import { stack, brick } from "../lib/plate.mjs";
import { mound, tuft, flower, pebble } from "../lib/flora.mjs";

const PROF = chamfer(0.18, 0.18, 0.04);

export function buildPost() {
  mound(grass, 0, 0, 0.34, 0.11, [GRASS_DEEP, GRASS, GRASS_ALT]);
  stack(wood, 0, 0, [[0, 1.4], [0.06, 1.4], [0.1, 1.12], [0.3, 1.12], [0.3, 1.0]], PROF, () => WOOD_DEEP, false);
  stack(shaft, 0, 0, [[0.3, 1.0], [POST_TOP, 1.0]], PROF, () => SHAFT, false);
  for (const y of [0.34, POST_TOP - 0.24]) stack(garnet, 0, 0, [[y, 1.0], [y + 0.012, 1.14], [y + 0.07, 1.14], [y + 0.082, 1.0]], PROF, () => GARNET, false);
  // Shelf under the box and two braces from the post to the shelf ends.
  brick(wood, V(0, POST_TOP + 0.03, -0.01), V(BOX.w + 0.03, 0, 0), V(0, 0.03, 0), V(0, 0, 0.36), WOOD, (f) => (f === 3 ? UNDER : WOOD));
  // A mint collar just under the shelf.
  stack(shaft, 0, 0, [[POST_TOP - 0.1, 1.0], [POST_TOP - 0.09, 1.2], [POST_TOP - 0.02, 1.2], [POST_TOP, 1.05]], PROF, () => MINT, false);
  for (const z of [-0.25, 0.25]) extrude(wood, V(0, POST_TOP - 0.28, 0), V(0, POST_TOP, z), chamfer(0.06, 0.06, 0.015), WOOD);
  for (const [x, z, s] of [[-0.3, 0.12, 0.2], [0.28, 0.18, 0.18], [0.05, -0.32, 0.17], [-0.2, -0.25, 0.16]]) tuft(grass, x, z, s, [GRASS, GRASS_ALT]);
  flower([grass, cream, sunny], 0.32, 0.05, 0.2, [GRASS, PETAL, SUN], 0.055);
  flower([grass, bird, sunny], -0.28, 0.26, 0.15, [GRASS, PETAL_CORAL, SUN], 0.05);
  flower([grass, cream, sunny], -0.1, 0.36, 0.11, [GRASS, PETAL, SUN], 0.045);
  pebble(bird, 0.38, -0.2, 0.05, PEBBLE); pebble(bird, -0.4, -0.05, 0.045, PEBBLE);
}
