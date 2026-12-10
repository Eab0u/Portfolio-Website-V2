// Stand-only soups (one per material), the seeded stream, the layout and a box helper.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { extrude, rect, chamfer } from "../lib/extrude.mjs";
export { rr, V, band, fan, extrude, rect, chamfer };

setSeed(20261209);
export const walls = new Soup();  // deep blue side walls, back wall, lamp housings
export const blue = new Soup();   // electric blue seats, riser bands, flags
export const garnet = new Soup(); // garnet seats, riser bands, rails, fascia, flags
export const cream = new Soup();  // warm cream tiers, posts, rails, pitch lines
export const sand = new Soup();   // aisle stairs
export const roof = new Soup();   // violet roof slab and ribs
export const sunny = new Soup();  // sun bunting flags and nosing
export const glow = new Soup();   // lamp faces
export const grass = new Soup();  // base slab
export const pitch = new Soup();  // mown pitch stripes

// Layout: the stand runs along x, facing +z onto a strip of pitch. G is the grass floor height.
export const G = 0.06;
export const BASE = { x0: -1.72, x1: 1.72, z0: -1.2, z1: 1.3, rim: 0.08, rimH: 0.035 };
// Tiers: front z F, depth D, first top T0, rise R, half width W.
export const TIER = { F: 0.42, D: 0.38, T0: 0.22, R: 0.17, W: 1.4, n: 3 };
export const tierTop = (i) => TIER.T0 + i * TIER.R;
export const tierFront = (i) => TIER.F - i * TIER.D;
export const BACK = { z0: -0.86, z1: tierFront(3), top: 1.0 };
export const AISLES = [-0.5, 0.5];
export const PITCH_Z = 0.66;

// Axis-aligned box; the bottom face is skipped unless asked (it always rests on something).
export function box(soup, x0, x1, y0, y1, z0, z1, set, bottom = false) {
  const c = V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), out = (p) => V().subVectors(p, c);
  const B = [V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1)], T = B.map((p) => V(p.x, y1, p.z));
  band(soup, B, T, set, out);
  soup.lit(T[0], T[1], T[2], set, V(0, 1, 0)); soup.lit(T[0], T[2], T[3], set, V(0, 1, 0));
  if (bottom) { soup.lit(B[0], B[1], B[2], set, V(0, -1, 0)); soup.lit(B[0], B[2], B[3], set, V(0, -1, 0)); }
}

// Sweep a convex (z, y) outline along x from x0 to x1. Points are absolute; caps fan to the centroid.
export function prism(soup, x0, x1, pts, set) {
  const n = pts.length, cz = pts.reduce((a, p) => a + p[0], 0) / n, cy = pts.reduce((a, p) => a + p[1], 0) / n;
  const prof = pts.map(([z, y]) => [z - cz, cy - y]);
  extrude(soup, V(x0, cy, cz), V(x1, cy, cz), prof, set, { side: V(0, 0, 1) });
}
