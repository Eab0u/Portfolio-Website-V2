// Small ground dressing shared by prop generators: a faceted grass mound around a foot, grass tufts,
// little flowers on stems and pebbles. Every call draws from the seeded stream in lib/rng.mjs.
import { V } from "./soup.mjs";
import { band, fan } from "./rings.mjs";
import { ringAround } from "./shapes.mjs";
import { extrude, circle } from "./extrude.mjs";
import { rr } from "./rng.mjs";

const UP = V(0, 1, 0);

// Mound: skirt, a mid band of alternating facets and a top fan. sets = [deep, mid, alt].
export function mound(soup, x, z, r, h, [deep, mid, alt]) {
  const jit = Array.from({ length: 9 }, () => rr(0.88, 1.12)), ring = (rad, y) => ringAround(V(x, y, z), UP, rad, 9, 0, jit);
  const out = (p) => V(p.x - x, 0.3, p.z - z);
  band(soup, ring(r, 0), ring(r * 0.83, h * 0.6), deep, out);
  band(soup, ring(r * 0.83, h * 0.6), ring(r * 0.47, h), mid, out, (i) => (i % 2 ? alt : mid));
  fan(soup, ring(r * 0.47, h), V(x, h * 1.1, z), alt, () => UP);
}

// Four blades leaning out from (x, y, z).
export function tuft(soup, x, z, size, [a, b], y = 0) {
  for (let k = 0; k < 4; k++) {
    const t = rr(0, 6.28), w = size * 0.13, base = [0, 1, 2].map((i) => V(x + Math.cos(t + i * 2.1) * w, y - 0.005, z + Math.sin(t + i * 2.1) * w));
    fan(soup, base, V(x + Math.cos(t) * size * 0.45, y + size, z + Math.sin(t) * size * 0.45), k % 2 ? b : a, (p) => V(p.x - x, 0.2, p.z - z));
  }
}

// A flower: a stem (stem soup), a two-sided five-petal star (petal soup) and a heart (heart soup).
export function flower(soups, x, z, h, [stem, petals, heart], r = 0.05, y = 0) {
  extrude(soups[0], V(x, y, z), V(x, y + h, z), circle(0.009, 3), stem, { caps: false });
  const c = V(x, y + h, z), star = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2, k = i % 2 ? 0.44 : 1;
    return V(x + Math.cos(a) * r * k, c.y + (i % 2 ? 0.006 : -0.004), z + Math.sin(a) * r * k);
  });
  fan(soups[1], star, c.clone().add(V(0, 0.01, 0)), petals, () => UP);
  fan(soups[1], star, c.clone().add(V(0, -0.012, 0)), petals, () => V(0, -1, 0));
  fan(soups[2], ringAround(c.clone().add(V(0, 0.012, 0)), UP, r * 0.34, 5), c.clone().add(V(0, 0.024, 0)), heart, () => UP);
}

export function pebble(soup, x, z, r, set, y = 0) {
  const ring = ringAround(V(x, y + r * 0.25, z), UP, r, 5, rr(0, 1));
  fan(soup, ring, V(x, y + r * 0.85, z), set, (p) => V(p.x - x, 0.2, p.z - z));
}
