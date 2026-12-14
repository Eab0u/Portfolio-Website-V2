// Feet: a low faceted grass mound around each post, grass tufts, big daisies on stems (cream and ice
// petals with sun or coral hearts), a pair of coral mushrooms with cream spots at each foot, violet pebbles.
import { GRASS, GRASS_ALT, GRASS_DEEP, PEBBLE, PETAL, PETAL_ICE, SUN, BAND_CREAM, SHROOM, POST } from "./palette.mjs";
import { grass, iron, cream, sunny, paint, shaft, V, fan, ringAround, POST_X } from "./shared.mjs";
import { mound, tuft, flower, pebble } from "../lib/flora.mjs";
import { stack } from "../lib/plate.mjs";
import { circle } from "../lib/extrude.mjs";

const SETS = [GRASS_DEEP, GRASS, GRASS_ALT];

function mushroom(x, z, h, r) {
  stack(shaft, x, z, [[0, 0.55], [h, 0.45]], circle(r * 0.45, 5), () => POST, false);
  stack(paint, x, z, [[h - 0.01, 0.5], [h + r * 0.2, 1.0], [h + r * 0.75, 0.0]], circle(r, 6), () => SHROOM, false);
  // Two cream spots, each a tiny four-sided pyramid on the cap.
  for (const [dx, dz] of [[0.4, 0.35], [-0.45, 0.15]]) {
    const c = V(x + r * dx, h + r * 0.45, z + r * dz);
    fan(cream, ringAround(c, V(dx, 0.9, dz), r * 0.17, 4), c.clone().add(V(dx * r * 0.1, r * 0.12, dz * r * 0.1)), BAND_CREAM, (p) => V(p.x - x, 0.5, p.z - z));
  }
}

export function buildBase() {
  mound(grass, -POST_X, 0, 0.3, 0.1, SETS);
  mound(grass, POST_X, 0, 0.3, 0.1, SETS);
  [[-1.2, 0.12, 0.2], [-0.74, -0.14, 0.17], [0.72, 0.14, 0.18], [1.18, -0.12, 0.19]].forEach(([x, z, s]) => tuft(grass, x, z, s, [GRASS, GRASS_ALT]));
  flower([grass, cream, sunny], -0.7, 0.26, 0.24, [GRASS, PETAL, SUN], 0.09);
  flower([grass, cream, sunny], 1.2, 0.25, 0.28, [GRASS, PETAL, SUN], 0.095);
  flower([grass, cream, paint], -1.22, -0.16, 0.2, [GRASS, PETAL_ICE, SHROOM], 0.08);
  flower([grass, cream, paint], 0.7, -0.18, 0.18, [GRASS, PETAL_ICE, SHROOM], 0.075);
  mushroom(-1.12, 0.22, 0.1, 0.07); mushroom(-0.98, 0.3, 0.06, 0.045);
  mushroom(0.8, 0.24, 0.09, 0.065); mushroom(0.93, 0.31, 0.055, 0.042);
  pebble(iron, -1.27, 0.3, 0.05, PEBBLE); pebble(iron, 0.6, 0.26, 0.045, PEBBLE); pebble(iron, 1.28, -0.12, 0.05, PEBBLE);
}
