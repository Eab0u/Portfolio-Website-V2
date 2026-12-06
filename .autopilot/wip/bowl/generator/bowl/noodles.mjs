// Noodles: a low, wide sun-coral nest dome in a two-step coral-orange broth ring, with ten chunky
// hex-section noodle strands spiralling over it. Neighbouring strands alternate two sun values and
// turn in opposite directions, so they cross like a tossed pile instead of stacking in terraces.
import { NOODLE, NOODLE_ALT, NOODLE_DEEP, NOODLE_SAND, NEST, BROTH, BROTH_DEEP, BROTH_LIGHT } from "./palette.mjs";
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
  // Outer ring at the wall: the darkest, garnet-violet step of the broth ramp.
  band(broth, flat(0.795, 0.5), flat(0.756, 0), BROTH_DEEP, () => UP);
  band(broth, flat(0.756, 0), flat(HEAP_R + 0.01, 0.5), BROTH, () => UP);
  let prev = flat(HEAP_R + 0.01, 0.5);
  [0.6, 0.42, 0.22].forEach((r, n) => {
    const next = ringAround(V(0, heapY(r, 0) - 0.01, 0), UP, r, SIDES, n % 2 ? 0.5 : 0);
    // Three lighter amber facets in the ring next to the noodles, so the surface reads as soup.
    band(broth, prev, next, n ? NEST : BROTH, (p) => V(p.x, 0.6, p.z), (i) => (!n && [1, 6, 11].includes(i) ? BROTH_LIGHT : n ? NEST : BROTH));
    prev = next;
  });
  fan(broth, prev, V(0, heapY(0, 0) - 0.01, 0), NEST, () => UP);
  // Eleven strands spiral outward, wobbling in and out and over and under; odd strands turn the
  // other way. Lengths vary (thin 0.78x to 0.88x, thick 0.94x to 1x), thin strands hook up at the end, sand strands ride higher
  // and strands 1 and 6 arch into a loop above the rim line, so the nest reads tangled, not parallel.
  for (let k = 0; k < COUNT; k++) {
    const a0 = (k / COUNT) * Math.PI * 2 + rr(-0.2, 0.2), turn = (k % 2 ? -1 : 1) * rr(3.2, 4.0);
    const r0 = 0.08 + 0.06 * (k % 3), r1 = 0.62 - 0.05 * (k % 2), ph = rr(0, 6.28), lift = (k % 2) * 0.022;
    const thin = k % 3 === 2 || k === 9, sand = k === 3 || k === 7 || k === 10, len = thin ? 0.78 + 0.05 * (k % 3) : 0.94 + 0.03 * (k % 3);
    const path = Array.from({ length: SEG + 1 }, (_, i) => {
      const t = i / SEG, u = t * len, hook = thin && t > 0.7 ? ((t - 0.7) / 0.3) ** 2 : 0;
      const a = a0 + turn * u, r = r0 + (r1 - r0) * u + 0.035 * Math.sin(t * 9 + ph) - 0.08 * hook;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const loop = k === 1 || k === 6 ? 0.14 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.3) / 0.35))) : 0;
      const weave = 0.02 + 0.02 * Math.sin(t * 7 + ph);
      return V(x, heapY(x, z) + STRAND_R * 0.75 + lift + weave + (sand ? 0.035 : 0) + loop + 0.12 * hook, z);
    });
    const set = sand ? NOODLE_SAND : k % 2 ? NOODLE : k % 4 ? NOODLE_DEEP : NOODLE_ALT;
    strand(path, STRAND_R * (thin ? 0.6 : 1), set);
  }
}

