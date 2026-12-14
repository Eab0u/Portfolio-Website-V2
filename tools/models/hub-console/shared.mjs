// Console-only soups (one per material), the seeded random stream and the layout.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround, ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { VIOLET, VIOLET_TOP, GRASS, GRASS_ALT, GRASS_TOP } from "./palette.mjs";
export { rr, V, band, fan, ringAround, ball, extrude, rect, chamfer, circle };

setSeed(20261217);
export const violet = new Soup(new Map([[VIOLET, VIOLET_TOP]])); // body, legs, frames
export const glass = new Soup();     // ice glass panel
export const sunny = new Soup();     // trims, dials, cuffs, rivets
export const coral = new Soup();     // cable, dial pointers
export const glowMint = new Soup();  // mint buttons, screen wave
export const glowSun = new Soup();   // sun buttons, antenna bulb
export const glowCoral = new Soup(); // coral button
export const lever = new Soup();     // lever arm (node "lever")
export const knob = new Soup();      // coral knob (node "lever")
export const grass = new Soup(new Map([[GRASS, GRASS_TOP], [GRASS_ALT, GRASS_TOP]]));
export const UP = V(0, 1, 0);

// Layout: the slanted control deck faces +z (up and forward), width along x, on legs, standing on y = 0.
export const W = 0.52, BOTTOM = 0.8, LIP = { y: 1.04, z: 0.4 }, CREST = { y: 1.32, z: -0.02 }, BACK_Z = -0.32;
// Slant geometry: unit direction up the slant and its outward normal (in the yz plane).
const dy = CREST.y - LIP.y, dz = CREST.z - LIP.z, L = Math.hypot(dy, dz);
export const SLANT = { up: V(0, dy / L, dz / L), n: V(0, -dz / L, dy / L), len: L };
// The lever stands on the flat back deck, right side; its node pivot is the base of the arm.
export const LEVER_PIVOT = [0.3, CREST.y + 0.07, -0.17];
