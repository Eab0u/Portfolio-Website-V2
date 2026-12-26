// Camera-only soups (one per material), a point-transforming soup proxy, a z-axis ring helper and the layout.
import * as THREE from "three";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { tube } from "../lib/forms.mjs";
export { V, band, fan, ball, extrude, rect, chamfer, circle, tube };

export const violet = new Soup(); // body shell, reels, upper legs, focus ring
export const night = new Soup();  // lens barrel and hood, side panels, plates, lower legs, feet, hub
export const sunny = new Soup();  // collars, rims, rivets, reel hubs, crank
export const glass = new Soup();  // ice lens glass
export const glint = new Soup();  // glowing sun glint on the glass
export const blue = new Soup();   // electric blue lens hood
export const coral = new Soup();  // coral reel rim and record lamp

// A proxy that moves every point by matrix m before handing it to soup (build in a local frame, place it).
export const turned = (soup, m) => ({
  lit: (a, b, c, s, o) => soup.lit(a.clone().applyMatrix4(m), b.clone().applyMatrix4(m), c.clone().applyMatrix4(m), s, o && o.clone().transformDirection(m)),
});
// Local frame whose +z points along world +x (an outline drawn in XY becomes a plate in the YZ plane).
export const sideways = (x, y, z) => new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(x, y, z);

// n points around the z axis through (cx, cy) at depth z, phase k.
export const ringZ = (z, r, n, cx = 0, cy = 0, k = 0.5) =>
  Array.from({ length: n }, (_, i) => { const a = ((i + k) / n) * Math.PI * 2; return V(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z); });

// Layout: centered on x/z, standing on y = 0, lens toward +z.
export const BODY = { x: 0.25, y0: 0.7, y1: 1.1, z0: -0.33, z1: 0.29 };
export const LENS_Y = 0.92;
export const HUB_Y = 0.56;
export const REELS = [{ z: 0.07, y: 1.3, r: 0.16 }, { z: -0.29, y: 1.32, r: 0.18 }];
