// Noodles: a low, wide sun-coral nest dome in a two-step coral-orange broth ring, with ten chunky
// hex-section noodle strands spiralling over it. Neighbouring strands alternate two sun values and
// turn in opposite directions, so they cross like a tossed pile instead of stacking in terraces.
import { NOODLE, NOODLE_ALT, NOODLE_DEEP, NEST, BROTH, BROTH_DEEP } from "./palette.mjs";
import { noodles, broth, band, fan, ringAround, rr, V, UP, BROTH_Y, HEAP_R, STRAND_R, heapY } from "./shared.mjs";

const SIDES = 16, SEG = 12, COUNT = 11;

// A hex tube along a path of points. The end rings shrink and each end closes in a short cone
// past the last point, so strands finish in rounded points instead of flat stubs.
function strand(path, r, set) {
  const last = path.length - 1;
  const rings = path.map((p, i) => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(last, i + 1)];
    return ringAround(p, V().subVectors(b, a), r * (i === 0 || i === last ? 0.6 : 1), 6, 0.5);
  });
  for (let i = 0; i < path.length - 1; i++) {
    const c = path[i].clone().add(path[i + 1]).multiplyScalar(0.5);
    band(noodles, rings[i], rings[i + 1], set, (p) => V().subVectors(p, c));
  }
  const tip = (e, n) => path[e].clone().addScaledVector(V().subVectors(path[e], path[n]).normalize(), r * 1.4);
  const t0 = tip(0, 1), t1 = tip(last, last - 1);
  fan(noodles, rings[0], t0, set, () => V().subVectors(path[0], path[1]));
  fan(noodles, rings[last], t1, set, () => V().subVectors(path[last], path[last - 1]));
}

export function buildNoodles() {
  // Broth in three value steps: a deeper coral-sun ring at the wall, a mid ring, then the lighter
  // sun-coral nest dome rising in the middle.
  const flat = (r, k) => ringAround(V(0, BROTH_Y, 0), UP, r, SIDES, k);
  band(broth, flat(0.795, 0.5), flat(0.756, 0), BROTH_DEEP, () => UP);
  band(broth, flat(0.756, 0), flat(HEAP_R + 0.01, 0.5), BROTH, () => UP);
  let prev = flat(HEAP_R + 0.01, 0.5);
  [0.6, 0.42, 0.22].forEach((r, n) => {
    const next = ringAround(V(0, heapY(r, 0) - 0.01, 0), UP, r, SIDES, n % 2 ? 0.5 : 0);
    band(broth, prev, next, n ? NEST : BROTH, (p) => V(p.x, 0.6, p.z));
    prev = next;
  });
  fan(broth, prev, V(0, heapY(0, 0) - 0.01, 0), NEST, () => UP);
  // Ten strands: each spirals from an inner radius out to the rim side over about 1.2 turns' worth
  // of arc, wobbling in and out; odd strands turn the other way and ride a little higher.
  for (let k = 0; k < COUNT; k++) {
    const a0 = (k / COUNT) * Math.PI * 2 + rr(-0.2, 0.2), turn = (k % 2 ? -1 : 1) * rr(3.2, 4.0);
    const r0 = 0.08 + 0.06 * (k % 3), r1 = 0.62 - 0.05 * (k % 2), ph = rr(0, 6.28), lift = (k % 2) * 0.022;
    const path = Array.from({ length: SEG + 1 }, (_, i) => {
      const t = i / SEG, a = a0 + turn * t, r = r0 + (r1 - r0) * t + 0.035 * Math.sin(t * 9 + ph);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      return V(x, heapY(x, z) + STRAND_R * 0.75 + lift, z);
    });
    strand(path, STRAND_R, k % 2 ? NOODLE : k % 4 ? NOODLE_DEEP : NOODLE_ALT);
  }
}

