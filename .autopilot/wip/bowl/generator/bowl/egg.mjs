// Egg half and fish-cake slice (tertiary touches) lying on the noodle heap. Egg: an oval offWhite
// cup, cut side up, with a domed sun-yellow yolk. Fish cake: a thin offWhite disc with a coral
// pinwheel swirl (geometry, generic). Each part sits in its own glow mesh so it never greys.
import { EGG_WHITE, YOLK, FISH_PINK } from "./palette.mjs";
import { egg as eggSoup, yolk, body, band, fan, V, heapY, ON_TOP } from "./shared.mjs";

// An oval ring of 8 points around c in the plane (d, s), lifted h along n.
const ovalAt = (c, d, s, n, L, W) => (k, h, ph = 0.5) => Array.from({ length: 8 }, (_, i) => {
  const t = ((i + ph) / 8) * Math.PI * 2;
  return c.clone().addScaledVector(d, Math.cos(t) * L * k).addScaledVector(s, Math.sin(t) * W * k).addScaledVector(n, h);
});
const frame = (x, z, a, lift) => ({
  d: V(Math.cos(a), 0, Math.sin(a)), s: V(-Math.sin(a), 0, Math.cos(a)),
  n: V(x * 0.5, 1, z * 0.5).normalize(), c: V(x, heapY(x, z) + ON_TOP + lift, z),
});

export function egg(x, z, a, L = 0.23, W = 0.16) {
  const { d, s, n, c } = frame(x, z, a, 0.055), oval = ovalAt(c, d, s, n, L, W);
  const rim = oval(1, 0), belly = oval(0.82, -0.055), yolkRim = oval(0.58, 0.004), yolkMid = oval(0.4, 0.05);
  const outward = (p) => V().subVectors(p, c).addScaledVector(n, -0.02);
  band(eggSoup, rim, belly, EGG_WHITE, outward);
  fan(eggSoup, belly, c.clone().addScaledVector(n, -0.08), EGG_WHITE, () => n.clone().negate());
  band(eggSoup, rim, yolkRim, EGG_WHITE, () => n);
  band(yolk, yolkRim, yolkMid, YOLK, (p) => V().subVectors(p, c).add(n));
  fan(yolk, yolkMid, c.clone().addScaledVector(n, 0.085), YOLK, () => n);
}

export function fishCake(x, z, a, r = 0.1) {
  const { d, s, n, c } = frame(x, z, a, 0.03), oval = ovalAt(c, d, s, n, r, r);
  const top = oval(1, 0.012), bot = oval(1, -0.018), inner = oval(0.62, 0.016, 1.1);
  band(eggSoup, top, bot, EGG_WHITE, (p) => V().subVectors(p, c));
  fan(eggSoup, bot, c.clone().addScaledVector(n, -0.018), EGG_WHITE, () => n.clone().negate());
  // Outer offWhite band, then a pinwheel: inner ring twisted by 0.6 of a step, wedges alternate.
  band(eggSoup, top, inner, EGG_WHITE, () => n);
  const hub = c.clone().addScaledVector(n, 0.02);
  inner.forEach((p, i) => (i % 2 ? eggSoup : body).lit(p, inner[(i + 1) % 8], hub, i % 2 ? EGG_WHITE : FISH_PINK, n));
}
