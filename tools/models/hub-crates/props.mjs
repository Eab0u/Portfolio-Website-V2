// Cluster props: a mint barrel with blue hoops and a sun lid rim, a small blue-and-sun pennant on the top
// crate, a grass mound under the cluster with tufts, daisies and pebbles.
import { GARNET, BARREL, BARREL_ALT, MINT, MINT_DEEP, BLUE_DEEP, SUN, ICE, GRASS, GRASS_ALT, GRASS_DEEP, PETAL, PEBBLE, CORAL } from "./palette.mjs";
import { mint, blue, sunny, cream, stone, grass, coral, V, fan, extrude, circle, rect } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";
import { mound, tuft, flower, pebble } from "../lib/flora.mjs";

const DEC = circle(1, 10);

export function barrel(x, z, h, r) {
  stack(stone, x, z, [[0, r * 0.86], [h * 0.25, r * 0.98], [h * 0.5, r], [h * 0.75, r * 0.98], [h, r * 0.86]], DEC, (i) => (i % 2 ? BARREL_ALT : BARREL), true);
  for (const y of [h * 0.12, h * 0.88]) stack(sunny, x, z, [[y - 0.035, r * 0.9 + 0.014], [y + 0.035, r * 0.93 + 0.014]], DEC, () => SUN, false);
  stack(sunny, x, z, [[h * 0.46, r + 0.014], [h * 0.54, r + 0.014]], DEC, () => SUN, false);
  stack(mint, x, z, [[h, r * 0.86], [h + 0.02, r * 0.88], [h + 0.025, r * 0.74]], DEC, () => MINT, true);
}

export function pennant(base, h) {
  extrude(sunny, base, base.clone().add(V(0, h, 0)), rect(0.04, 0.04), SUN);
  const t = base.clone().add(V(0, h - 0.02, 0)), b = base.clone().add(V(0, h - 0.3, 0)), tip = base.clone().add(V(0.42, h - 0.16, 0.05));
  for (const s of [1, -1]) coral.lit(t, b, tip, GARNET, V(0, 0, s));
  fan(mint, [t.clone().add(V(0.04, -0.07, 0.004)), b.clone().add(V(0.04, 0.07, 0.004)), tip.clone().add(V(-0.18, 0, 0.002))], t.clone().lerp(b, 0.5).add(V(0.06, 0, 0.006)), MINT, () => V(0, 0, 1));
  fan(mint, [t.clone().add(V(0.04, -0.07, -0.004)), b.clone().add(V(0.04, 0.07, -0.004)), tip.clone().add(V(-0.18, 0, -0.002))], t.clone().lerp(b, 0.5).add(V(0.06, 0, -0.006)), MINT, () => V(0, 0, -1));
}

export function ground() {
  for (const [x, z, s] of [[-1.05, -0.1, 0.2], [0.95, -0.95, 0.18], [-0.7, -1.2, 0.17], [1.15, 0.0, 0.19], [-1.2, 0.5, 0.16], [0.8, 0.45, 0.17]]) tuft(grass, x, z, s, [GRASS, GRASS_ALT]);
  flower([grass, cream, sunny], -1.0, 0.25, 0.22, [GRASS, PETAL, SUN], 0.085);
  flower([grass, cream, coral], 1.05, -0.4, 0.2, [GRASS, PETAL, CORAL], 0.08);
  flower([grass, cream, sunny], -0.4, -1.25, 0.18, [GRASS, PETAL, SUN], 0.075);
  pebble(stone, -1.2, -0.6, 0.06, PEBBLE); pebble(stone, 1.25, 0.35, 0.055, PEBBLE); pebble(stone, 0.5, -1.25, 0.05, PEBBLE);
}
