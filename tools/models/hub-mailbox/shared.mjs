// Mailbox-only soups (one per material), the seeded random stream and the layout.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround, ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { WOOD, WOOD_TOP, GRASS, GRASS_ALT, GRASS_TOP } from "./palette.mjs";
export { rr, V, band, fan, ringAround, ball, extrude, rect, chamfer, circle };

setSeed(20261214);
export const wood = new Soup(new Map([[WOOD, WOOD_TOP]]));
export const blue = new Soup();    // box body, bands, door
export const roof = new Soup();    // mint shingles
export const cream = new Soup();   // envelopes, plaque, petals
export const sunny = new Soup();   // ridge cap, knob, hinges, rivets, flower hearts
export const flag = new Soup();    // garnet flag (own node)
export const flagPin = new Soup(); // sun pin on the flag (own node)
export const bird = new Soup();    // coral bird and pebbles
export const shaft = new Soup();   // post shaft (warm sand tint)
export const glow = new Soup();   // envelope seals
export const ice = new Soup();    // ice envelope and decal
export const garnet = new Soup(); // garnet post bands
export const grass = new Soup(new Map([[GRASS, GRASS_TOP], [GRASS_ALT, GRASS_TOP]]));
export const UP = V(0, 1, 0);

// Layout: the door faces +z. A round-top box on a post: straight walls from y0 to y1, a half-round top of radius w.
export const BOX = { w: 0.25, y0: 0.98, y1: 1.3, z0: -0.32, z1: 0.3 };
// Everything above the shelf is built at the original height and lifted by LIFT in the entry file, so the
// post stands taller (the flag node pivot below is given after the lift).
export const LIFT = 0.22;
export const POST_TOP = 0.92 + 0.22;
// The flag hinges on the right wall (+x); its pivot is the base of the raised arm.
// The flag hinges on a bracket off the right wall, clear of the hood; pivot is the base of the raised arm.
export const FLAG_PIVOT = [BOX.w + 0.11, 1.08 + 0.22, -0.12];
