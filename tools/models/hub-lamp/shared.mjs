// Lamp-only soups (one per material), the seeded random stream and the layout.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround, ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { SAND, SAND_ALT, SAND_TOP } from "./palette.mjs";
export { rr, V, band, fan, ringAround, ball, extrude, rect, chamfer, circle };

setSeed(20261215);
export const violet = new Soup();  // post, cage, cup, cap
export const sunny = new Soup();   // collars, rims, finial
export const crystal = new Soup(); // glowing crystal
export const flies = new Soup();   // fireflies
export const sand = new Soup(new Map([[SAND, SAND_TOP], [SAND_ALT, SAND_TOP]])); // plinth
export const tiles = new Soup();   // coral and mint tile band on the plinth, coral vine blooms, pebbles
export const vine = new Soup();    // mint vine and leaves, grass, flower stems
export const cream = new Soup();   // flower petals
export const UP = V(0, 1, 0);

// Layout: centered on x/z, standing on y = 0.
export const PLINTH_TOP = 0.3, POST_TOP = 1.5, CUP_Y = 1.58, CRYSTAL = { y0: 1.58, y1: 2.2, r: 0.2 }, CAP_Y = 2.14;
