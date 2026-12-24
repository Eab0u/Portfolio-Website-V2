// Relic soups (one per material) and small shared shape helpers.
import { V, Soup } from "../lib/soup.mjs";
export { V };

export const core = new Soup();
export const frost = new Soup(); // the core's ice half
export const heart = new Soup(); // mint tables and bevels, the brightest glow
export const spark = new Soup(); // pale hot centers, the brightest pixels
export const violet = new Soup();
export const lavender = new Soup();
export const indigo = new Soup();
export const hoop = new Soup(); // ring bands, bluer than the cradle
export const gold = new Soup();
export const shards = new Soup();

// Hands every face to the soup its color set belongs to, so one swept form can span several materials.
export const router = (routes) => ({ lit: (a, b, c, set, out) => routes.get(set).lit(a, b, c, set, out) });

// Horizontal ring of n points at height y, phase k.
export const level = (r, y, n, k = 0) => Array.from({ length: n }, (_, i) => {
  const a = ((i + k) / n) * Math.PI * 2;
  return V(Math.cos(a) * r, y, Math.sin(a) * r);
});
