// The foot: a grass mound under a two-tier octagonal deep blue plinth with bevelled edges, a band of
// alternating garnet and sun tiles round the lower tier, eight sun bolts on its ledge, and grass tufts,
// two small cream flowers, violet pebbles and a little coral training cone on the grass. No concrete grey anywhere.
import { BLUE_DEEP, BLUE, GARNET, SUN, SUN_DEEP, GRASS, GRASS_ALT, GRASS_DEEP, PETAL, PEBBLE, CORAL, HAZARD_SUN, NIGHT } from "./palette.mjs";
import { deep, garnet, sunny, grass, coral, V, ball, circle, PLINTH_TOP } from "./shared.mjs";
import { stack, brick } from "../lib/plate.mjs";
import { mound, tuft, flower, pebble } from "../lib/flora.mjs";

const OCT = circle(1, 8, 0);
const T = PLINTH_TOP;

export function buildBase() {
  mound(grass, 0, 0, 0.74, 0.05, [GRASS_DEEP, GRASS, GRASS_ALT]);
  // Lower tier with a bevelled lip, then a narrower upper tier.
  stack(deep, 0, 0, [[0.02, 0.42], [0.1, 0.42], [0.12, 0.39], [0.12, 0.31], [T - 0.02, 0.3], [T, 0.28]], OCT,
    (i) => (i === 1 ? BLUE : BLUE_DEEP), true);
  // Tile band: one tile per lower-tier face, garnet and sun in turn.
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2, n = V(Math.cos(a), 0, Math.sin(a)), t = V(-n.z, 0, n.x);
    const r = 0.42 * Math.cos(Math.PI / 8) + 0.006;
    brick(i % 2 ? sunny : garnet, V(n.x * r, 0.06, n.z * r), n.clone().multiplyScalar(0.008), V(0, 0.025, 0), t.multiplyScalar(0.1), i % 2 ? SUN_DEEP : GARNET);
  }
  // Sun bolts on the lower ledge, between the tiers.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    ball(sunny, V(Math.cos(a) * 0.35, 0.125, Math.sin(a) * 0.35), 0.018, SUN);
  }
  for (const [x, z, s] of [[0.55, 0.2, 0.17], [-0.5, 0.36, 0.15], [0.12, -0.56, 0.16], [-0.56, -0.2, 0.17], [0.36, 0.5, 0.14], [0.44, -0.4, 0.13]]) tuft(grass, x, z, s, [GRASS, GRASS_ALT], 0.03);
  flower([grass, sunny, garnet], 0.5, 0.42, 0.16, [GRASS, PETAL, GARNET], 0.06, 0.03);
  flower([grass, sunny, garnet], -0.48, -0.4, 0.13, [GRASS, PETAL, GARNET], 0.05, 0.03);
  // Training cone: a night square foot, a coral hexagonal cone with a muted sun band.
  const cx = -0.44, cz = 0.5, HEX = circle(1, 6);
  stack(deep, cx, cz, [[0.0, 0.085], [0.05, 0.085]], circle(1, 4), () => NIGHT, true);
  stack(coral, cx, cz, [[0.05, 0.06], [0.1, 0.045]], HEX, () => CORAL, false);
  stack(sunny, cx, cz, [[0.1, 0.045], [0.13, 0.036]], HEX, () => HAZARD_SUN, false);
  stack(coral, cx, cz, [[0.13, 0.036], [0.2, 0.012]], HEX, () => CORAL, true);
  pebble(grass, -0.3, 0.56, 0.05, PEBBLE, 0.03); pebble(grass, 0.6, -0.12, 0.045, PEBBLE, 0.03); pebble(grass, -0.6, 0.1, 0.04, PEBBLE, 0.03);
}
