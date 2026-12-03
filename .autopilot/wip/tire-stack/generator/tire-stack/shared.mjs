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
export const mint = new Soup();   // hub cap on the top tire

// Layout: a near-square cluster. The tire stack sits left of centre on the grass; three low, wide
// barriers stand in an arc beside and behind it on a sand patch (never on the camera diagonals,
// so all four tire bands show), one small block lies knocked over by the right edge.
export const BASE = { x0: -1.0, x1: 1.1, z0: -1.18, z1: 1.18, y: 0.08, rim: 0.09 };
export const STACK = { x: -0.38, z: 0.0, R: 0.3, r: 0.12, h: 0.17, n: 4 };
export const PATCH = { r0: 0.44, r1: 1.07, a: 1.85, y: 0.1 };
const arc = (deg, r, H, stripe, lean = 0) => {
  const t = (deg * Math.PI) / 180;
  return { x: STACK.x + Math.cos(t) * r, z: STACK.z + Math.sin(t) * r, yaw: -t - Math.PI / 2, H, stripe, lean, floor: PATCH.y };
};
// Barrier blocks: centre (x, z), yaw, height H, stripe color, lean, floor y, scale s, or fallen.
export const ROCKS = [[-0.8, 0.55, 0.07, "coral"], [-0.6, 0.92, 0.055, "sand"], [0.9, 0.78, 0.065, "coral"], [-0.62, -0.42, 0.05, "sand"]];
export const BLOCKS = [
  arc(-82, 0.84, 0.3, "cream"),
  arc(0, 0.76, 0.33, "blue", 0.1),
  arc(75, 0.76, 0.28, "cream"),
  { x: 0.8, z: -0.66, yaw: Math.PI / 2, H: 0.3, s: 0.7, stripe: "blue", fallen: true, floor: BASE.y },
];
export const CONE = { x: -0.74, z: -0.66 };
