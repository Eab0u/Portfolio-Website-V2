// Tire-stack-only soups (one per material), the seeded stream and the layout.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { ball } from "../lib/shapes.mjs";
export { rr, V, band, fan, extrude, rect, chamfer, circle, ball };

setSeed(20261202);
export const blue = new Soup();   // electric blue tires
export const cream = new Soup();  // warm cream tires
export const coral = new Soup();  // barrier blocks and their blue stripes
export const sunny = new Soup();  // thin sun line on the top tire and the cone
export const deep = new Soup();   // hub holes
export const grass = new Soup();  // base slab and tufts
export const sand = new Soup();   // sand patch under the barriers, sand pebbles
export const reflect = new Soup(); // barrier reflector squares
export const violet = new Soup(); // barrier base skirts
export const mint = new Soup();   // hub cap on the top tire
export const stripe = new Soup(); // peach-cream barrier stripes

// Layout: the tire stack stands left of centre on grass; three barrier blocks (about 60% of the
// stack height) stand in a straight, slightly staggered row to its right, a sun cone ends the row.
export const BASE = { x0: -1.0, x1: 1.1, z0: -1.18, z1: 1.18, y: 0.08, rim: 0.09 };
export const STACK = { x: -0.46, z: 0.0, R: 0.3, r: 0.12, h: 0.17, n: 4 };
export const ROCKS = [[-0.8, 0.55, 0.07, "coral"], [-0.6, 0.92, 0.055, "sand"], [0.9, 0.5, 0.065, "coral"], [-0.7, -0.5, 0.05, "sand"]];
// Barrier blocks: centre (x, z), yaw (long side along z), height H, stripe color, floor y.
const row = (x, z, stripe) => ({ x, z, yaw: Math.PI / 2, H: 0.34, stripe, floor: BASE.y });
export const BLOCKS = [row(0.52, -0.6, "cream"), row(0.58, -0.1, "blue"), row(0.52, 0.4, "cream")];
export const CONE = { x: 0.74, z: 0.82 };
