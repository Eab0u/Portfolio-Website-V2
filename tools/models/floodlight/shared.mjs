// Floodlight-only soups (one per material), a point-transforming soup proxy, the mast taper and the layout.
import * as THREE from "three";
import { setSeed } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
export { V, band, fan, ball, extrude, rect, chamfer, circle };

setSeed(20261214);
export const blue = new Soup();    // mast, legs, braces, lamp frame
export const deep = new Soup();    // plinth, lamp housings, deck
export const garnet = new Soup();  // ladder stripe, hoods, plinth tiles
export const sunny = new Soup();   // bolts, collars, rivets, rail
export const lampIce = new Soup(); // glowing ice lenses
export const lampCream = new Soup(); // glowing cream lenses
export const grass = new Soup();   // mound, tufts, flower stems, pebbles, mint cage hoops
export const violet = new Soup();  // lamp frame
export const night = new Soup();   // lamp housings, bezels, ballast box, deck
export const coral = new Soup();   // service hatch, hazard chevrons
export const lampSun = new Soup(); // glowing sun core rings in the lenses

// A proxy that moves every point by matrix m before handing it to soup (build in a local frame, place it).
export const turned = (soup, m) => ({
  lit: (a, b, c, s, o) => soup.lit(a.clone().applyMatrix4(m), b.clone().applyMatrix4(m), c.clone().applyMatrix4(m), s, o && o.clone().transformDirection(m)),
});

// Layout: centered on x/z, standing on y = 0, lamp head toward +z.
export const PLINTH_TOP = 0.2;
export const MAST = { y0: PLINTH_TOP, y1: 1.95, r0: 0.15, r1: 0.085 };
// Mast half-width at height y (a straight taper).
export const hw = (y) => MAST.r0 + ((MAST.r1 - MAST.r0) * (y - MAST.y0)) / (MAST.y1 - MAST.y0);
// Lamp head: center, downward tilt (radians about x) and the frame's local half sizes.
export const HEAD = { y: 2.24, z: 0.06, tilt: 0.2, w: 0.5, h: 0.3 };
export const headMatrix = () => new THREE.Matrix4().makeRotationX(HEAD.tilt).setPosition(0, HEAD.y, HEAD.z);
