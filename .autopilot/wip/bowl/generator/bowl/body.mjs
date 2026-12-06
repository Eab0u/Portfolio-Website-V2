// Bowl body: a faceted coral bowl on a sun-yellow foot ring, with a raised sun band around the
// belly, a cream rim band with coral sawtooth teeth (geometry, not print), a beveled cream lip and a
// cream inner wall down to the broth line. Facet columns alternate two coral values; a narrow
// ring under the shoulder cycles three (light, mid and a garnet-leaning deep coral).
import { CORAL, CORAL_ALT, CORAL_DEEP, SUN_BAND, CREAM, CREAM_ALT, CREAM_BEVEL } from "./palette.mjs";
import { body, cream, noodles, band, fan, ring, V, N, RIM_Y, BROTH_Y } from "./shared.mjs";

// Outward hint for the outer shell and inward hint for the inner wall.
const out = (p) => V(p.x, (p.y - 0.25) * 0.6, p.z);
const inward = (p) => V(-p.x, 0.5, -p.z);
const alt = (a, b) => (i) => (i % 2 ? b : a);
// Three-tone facet columns (offset k), so big belly faces break into light, mid and deep coral.
const tri3 = (k) => (i) => [CORAL, CORAL_ALT, CORAL_DEEP][(i + k) % 3];

// Outer profile from the foot up: [radius, y, phase, soup, color pick].
const OUTER = [
  [0.3, 0.0, 0], [0.335, 0.075, 0], [0.4, 0.095, 0.5], [0.57, 0.165, 0], [0.69, 0.25, 0.5],
  [0.765, 0.31, 0.5], [0.805, 0.37, 0.5], [0.832, 0.408, 0], [0.85, 0.45, 0], [0.878, 0.525, 0.5],
];

export function buildBody() {
  const R = OUTER.map(([r, y, k]) => ring(r, y, k));
  // Foot: sun-yellow ring with a coral underside disc.
  fan(body, R[0], V(0, 0.02, 0), CORAL, () => V(0, -1, 0));
  band(noodles, R[0], R[1], SUN_BAND, out);
  band(body, R[1], R[2], CORAL, out);
  band(body, R[2], R[3], CORAL, out, tri3(0));
  band(body, R[3], R[4], CORAL, out, tri3(1));
  band(noodles, R[4], R[5], SUN_BAND, out);
  band(noodles, R[5], R[6], SUN_BAND, out);
  band(body, R[6], R[7], CORAL, out, tri3(2));
  band(body, R[7], R[8], CORAL, out, (i) => [CORAL_DEEP, CORAL_ALT, CORAL][i % 3]);
  band(body, R[8], R[9], CORAL, out, alt(CORAL_ALT, CORAL));
  rimBand(R[9]);
  // Lip: outer bevel, flat top, inner bevel, then the cream inner wall to the broth line.
  // The outer chamfer is wide and tilted up so the sun side catches a cream highlight.
  const top = ring(0.9, 0.6, 0.5), lipO = ring(0.878, RIM_Y, 0.5), lipI = ring(0.845, RIM_Y, 0.5);
  const inner = ring(0.83, RIM_Y - 0.025, 0.5), wall = ring(0.79, BROTH_Y - 0.005, 0.5);
  band(cream, top, lipO, CREAM, (p) => V(p.x, 1, p.z));
  band(cream, lipO, lipI, CREAM, () => V(0, 1, 0));
  band(cream, lipI, inner, CREAM_BEVEL, inward);
  band(cream, inner, wall, CREAM, inward, alt(CREAM, CREAM_ALT));
}

// Rim band from the belly ring up to the rim: the lower row of up-pointing triangles is coral,
// so coral teeth rise into a cream band (a sawtooth edge made of geometry, not print).
function rimBand(lo) {
  const mid = ring(0.895, 0.588, 0), hi = ring(0.9, 0.6, 0.5);
  const c = (a, b, d) => V().add(a).add(b).add(d).divideScalar(3);
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    // lo and hi are phase 0.5, so lo[i] and hi[i] sit between mid[i] and mid[j].
    cream.lit(mid[i], mid[j], hi[i], CREAM, out(c(mid[i], mid[j], hi[i])));
    cream.lit(mid[j], hi[j], hi[i], CREAM, out(c(mid[j], hi[j], hi[i])));
    cream.lit(lo[i], mid[j], mid[i], CREAM, out(c(lo[i], mid[j], mid[i])));
    body.lit(lo[i], lo[j], mid[j], CORAL, out(c(lo[i], lo[j], mid[j])));
  }
}
