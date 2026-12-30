// Light gantry soups (one per material, one per lamp lens), the layout, and small bolt and box helpers.
import { V, Soup } from "../lib/soup.mjs";
import { extrude, circle } from "../lib/extrude.mjs";
import { brick } from "../lib/plate.mjs";
export { V };

export const violet = new Soup();
export const deep = new Soup();
export const pale = new Soup();
export const sunny = new Soup();
export const pip = new Soup(); // coral tip on the crown cap
export const lenses = Array.from({ length: 5 }, () => new Soup());

// Layout: pylons at x = +-PX, and the arch path from the right foot (t = 0) over the crown (t = SEGS / 2)
// to the left foot (t = SEGS), a squared-off half ellipse in 12 segments.
export const PX = 1.27, SEGS = 12, CROWN = 1.57;
export const DEPTH = 0.34, THICK = 0.27; // arch section before scaling: z by thickness
const pow = (v) => Math.sign(v) * Math.abs(v) ** 0.8;
const node = (i) => { const a = (Math.PI * i) / SEGS; return V(PX * pow(Math.cos(a)), 0.86 + (CROWN - 0.86) * pow(Math.sin(a)), 0); };
export const PATH = Array.from({ length: SEGS + 1 }, (_, i) => node(i));
export const scaleAt = (t) => 0.72 + 0.14 * Math.abs(1 - (2 * t) / SEGS);
export const BAR_Y = 1.08; // light bar height, also the lamp row
export const R = 0.165; // lamp housing radius
export const LAMPS = [-2, -1, 0, 1, 2].map((i) => [i * 0.385, BAR_Y, 0.13]);

// A small faceted bolt head from c along dir.
export const bolt = (soup, c, dir, r, h, set) =>
  extrude(soup, c, c.clone().addScaledVector(dir, h), circle(r, 5), set, { caps: "b", scaleB: 0.7 });

// Axis-aligned box around (x, y, z) with half sizes.
export const cube = (soup, x, y, z, hx, hy, hz, set) => brick(soup, V(x, y, z), V(hx, 0, 0), V(0, hy, 0), V(0, 0, hz), set);
