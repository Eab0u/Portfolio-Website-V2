// Crates-only soups (one per material), the seeded random stream and the layout.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround, ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { GRASS, GRASS_ALT, GRASS_TOP, VIOLET, VIOLET_TOP } from "./palette.mjs";
export { rr, V, band, fan, ringAround, ball, extrude, rect, chamfer, circle };

setSeed(20261216);
export const coral = new Soup();   // coral crate
export const blue = new Soup();    // blue crate, barrel hoops
export const sunny = new Soup();   // sun crate, straps, buckles
export const mint = new Soup();    // mint barrel, mint crate bits, flag
export const cream = new Soup();   // stencil stamps, petals
export const stone = new Soup(new Map([[VIOLET, VIOLET_TOP]])); // violet pad ring, pebbles
export const pad = new Soup();     // the glowing pressure pad (mesh named "pad")
export const padCore = new Soup(); // its hot sun hexagon (child mesh of "pad", sun emissive)
export const grass = new Soup(new Map([[GRASS, GRASS_TOP], [GRASS_ALT, GRASS_TOP]]));
export const UP = V(0, 1, 0);

// Layout: the cluster stands behind (-z), the pad in front (+z), all on y = 0.
export const PAD = { x: 0, z: 0.9, r: 0.56 };
