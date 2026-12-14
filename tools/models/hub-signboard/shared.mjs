// Signboard-only soups (one per material), the seeded random stream and the layout.
// Generic helpers come from tools/models/lib/.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround, ball } from "../lib/shapes.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { WOOD, WOOD_ALT, WOOD_TOP, GRASS, GRASS_ALT, GRASS_TOP } from "./palette.mjs";
export { rr, V, band, fan, ringAround, ball, extrude, rect, chamfer, circle };

setSeed(20261213);
// Upward wood and grass faces get a lighter top step, so the sun catches ledges, caps and mound tops.
export const wood = new Soup(new Map([[WOOD, WOOD_TOP], [WOOD_ALT, WOOD_TOP]]));
export const paint = new Soup();  // coral board field and the bust
export const cream = new Soup();  // border line, medallion face, petals
export const sunny = new Soup();  // stripe, medallion rim, knobs, studs, gem, flower hearts
export const iron = new Soup();   // lantern bracket, hook, cage, roof, pebbles
export const glow = new Soup();   // lantern panes
export const backCream = new Soup(); // back cream planks (own warm tint against the ice fill)
export const shaft = new Soup(); // post shafts (own warm cream tint so lit shafts stay pale)
export const mint = new Soup();   // mint bands (own mesh so the coral wood tint never greys them)
export const grass = new Soup(new Map([[GRASS, GRASS_TOP], [GRASS_ALT, GRASS_TOP]]));
export const UP = V(0, 1, 0);

// Layout: the board faces +z, centered on x, standing on y = 0. Posts at x = +-POST_X.
export const POST_X = 0.95, POST_W = 0.17, POST_TOP = 2.0;
// Board: half width HW (tucked 0.015 into each post), bottom B, shoulder T, arch rise A at the center.
export const HW = 0.88, B = 1.0, T = 1.66, A = 0.17;
// Depths: board back ZB, painted face ZF, raised frame front ZR.
export const ZB = -0.045, ZF = 0.045, ZR = 0.08;
export const archY = (x) => T + A * Math.cos((Math.PI / 2) * (x / HW));
const ARCH = Array.from({ length: 9 }, (_, k) => { const x = HW * (1 - k / 4); return [x, archY(x)]; });
// Board outline, counter-clockwise: bottom edge, right side, the arch right to left, left side.
export const OUTLINE = [[-HW, B], [HW, B], ...ARCH];
// Lantern hangs from a bracket on the right post's outer face.
export const LANTERN = { x: 1.44, top: 1.79, bottom: 1.4 };
