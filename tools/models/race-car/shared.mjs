// Race-car-only soups (one per material), the seeded stream, the layout, and three helpers:
// a chamfered loft along x, a recessed inlet for any ring, and a round rod.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
export { rr, V, band, fan, ball, extrude, rect, chamfer, circle };

setSeed(20261201);
export const body = new Soup();   // coral
export const sunny = new Soup();  // sun yellow
export const dark = new Soup();   // deep blue rubber and openings
export const wine = new Soup();   // garnet tail and rear endplates
export const cool = new Soup();   // ice tread bevels and the mint floor line
export const accent = new Soup(); // mint helmet
export const glow = new Soup();   // rear light

// Layout: nose points +x, the car is centered on z, wheels stand on y = 0.
export const FRONT = { x: 0.95, r: 0.27, w: 0.24, z: 0.66 };
export const REAR = { x: -0.72, r: 0.31, w: 0.32, z: 0.64 };
export const COCKPIT = { x0: -0.2, x1: 0.12, hw: 0.14, y: 0.44 };

// Station [x, z0, z1, y0, y1] to an 8-point chamfered ring in the plane x = const.
export function ring([x, z0, z1, y0, y1], ct = 0.06, cb = 0.03) {
  const t = Math.min(ct, (y1 - y0) * 0.35, (z1 - z0) * 0.35), b = Math.min(cb, (y1 - y0) * 0.3, (z1 - z0) * 0.3);
  return [[z1, y0 + b], [z1, y1 - t], [z1 - t, y1], [z0 + t, y1], [z0, y1 - t], [z0, y0 + b], [z0 + b, y0], [z1 - b, y0]]
    .map(([z, y]) => V(x, y, z));
}
const center = ([x, z0, z1, y0, y1]) => V(x, (y0 + y1) / 2, (z0 + z1) / 2);

// Loft stations in order; setFor(k) colors segment k (soup and set). Caps: "a", "b", both or none.
export function loft(stations, setFor, opts = {}) {
  const rings = stations.map((s) => ring(s, opts.ct, opts.cb));
  for (let k = 0; k < rings.length - 1; k++) {
    const c = center(stations[k]).lerp(center(stations[k + 1]), 0.5), [soup, s] = setFor(k);
    band(soup, rings[k], rings[k + 1], s, (p) => V(0, p.y - c.y, p.z - c.z), opts.pick?.(k));
  }
  const last = rings.length - 1, dir = Math.sign(stations[last][0] - stations[0][0]);
  const cap = (i, sgn) => { const [soup, s] = opts.capSet ?? setFor(i ? last - 1 : 0); fan(soup, rings[i], center(stations[i]), s, () => V(sgn, 0, 0)); };
  if (opts.caps === "a" || opts.caps === true) cap(0, -dir);
  if (opts.caps === "b" || opts.caps === true) cap(last, dir);
  return rings;
}

// A recessed opening in ring O (flat, facing `dir`): a lip band, inward walls, a deep back.
export function inlet(O, dir, k, depth, lip, wall, back) {
  const c = O.reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(O.length);
  const I = O.map((p) => c.clone().lerp(p, k)), I2 = I.map((p) => p.clone().addScaledVector(dir, -depth));
  band(lip[0], O, I, lip[1], () => dir);
  band(wall[0], I, I2, wall[1], (p) => V().subVectors(c, p).addScaledVector(dir, 0.3));
  fan(back[0], I2, c.clone().addScaledVector(dir, -depth), back[1], () => dir);
}

// A round rod from a to b with n sides.
export const rod = (soup, a, b, r, set, n = 5) => extrude(soup, a, b, circle(r, n), set);
