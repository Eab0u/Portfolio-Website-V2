// Plinth: a two-tier octagonal sand base with bevelled edges and a band of alternating coral and mint
// tiles, with grass tufts, daisies and violet pebbles around its foot.
import { SAND, SAND_ALT, SAND_DEEP, TILE, TILE_MINT, GRASS, GRASS_ALT, GRASS_DEEP, PETAL, PETAL_ICE, SUN, BLOOM, PEBBLE } from "./palette.mjs";
import { sand, tiles, vine, cream, sunny, V, circle } from "./shared.mjs";
import { stack, brick } from "../lib/plate.mjs";
import { mound, tuft, flower, pebble } from "../lib/flora.mjs";

const OCT = circle(1, 8, 0);
const ROWS = [[0, 0.72], [0.1, 0.72], [0.13, 0.67], [0.13, 0.54], [0.27, 0.5], [0.3, 0.44]];

export function buildBase() {
  mound(vine, 0, 0, 1.08, 0.07, [GRASS_DEEP, GRASS, GRASS_ALT]);
  stack(sand, 0, 0, ROWS, OCT, (i) => (i < 2 ? SAND_DEEP : i === 3 ? SAND_ALT : SAND), true);
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2, n = V(Math.cos(a), 0, Math.sin(a)), t = V(-n.z, 0, n.x);
    const r = 0.52 * Math.cos(Math.PI / 8) + 0.006;
    brick(i % 2 ? vine : tiles, V(n.x * r, 0.2, n.z * r), n.clone().multiplyScalar(0.01), V(0, 0.045, 0), t.multiplyScalar(0.1), i % 2 ? TILE_MINT : TILE);
  }
  for (const [x, z, s] of [[0.84, 0.15, 0.22], [-0.7, 0.5, 0.2], [0.2, -0.86, 0.19], [-0.86, -0.25, 0.21], [0.5, 0.72, 0.17], [-0.12, 0.88, 0.16]]) tuft(vine, x, z, s, [GRASS, GRASS_ALT], 0.03);
  flower([vine, cream, sunny], 0.68, 0.56, 0.26, [GRASS, PETAL, SUN], 0.095, 0.03);
  flower([vine, cream, tiles], -0.88, 0.12, 0.22, [GRASS, PETAL_ICE, BLOOM], 0.09, 0.03);
  flower([vine, cream, sunny], 0.62, -0.62, 0.2, [GRASS, PETAL, SUN], 0.085, 0.03);
  flower([vine, cream, tiles], -0.42, -0.8, 0.16, [GRASS, PETAL_ICE, BLOOM], 0.075, 0.03);
  pebble(tiles, -0.4, 0.84, 0.06, PEBBLE, 0.03); pebble(tiles, 0.9, -0.2, 0.065, PEBBLE, 0.03); pebble(tiles, -0.78, 0.58, 0.055, PEBBLE, 0.03);
}
