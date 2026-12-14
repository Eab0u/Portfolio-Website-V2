// Signboard color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Coral paint dominates the board face; warm cream and sun yellow support (border line, medallion,
// stripe, knobs, studs). Honey wood carries the posts, frame and carvings, deep indigo iron holds the
// lantern, and the lantern panes are the one glowing accent. Grass and violet pebbles sit at the feet.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// k moves the lit step from mid toward ramp's light; e eases the shadow step back toward mid.
const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };

// Honey wood: amber between sun and coral, a full value under the coral paint so the board pops.
const HONEY = mix(P.sun, P.coral, 0.42).multiplyScalar(0.95);
// Wood shade steps lean plum-violet (turned-away post sides, corbel and batten sides), never darker orange.
const PLUM = mix(P.violet, P.garnet, 0.2).lerp(C(P.coral), 0.1).multiplyScalar(0.85);
const plum = (s, t = 0.65) => [s[0], s[1], s[2].clone().lerp(PLUM, t)];
export const WOOD = plum(set(HONEY, 0.7, 0.15));
// Light honey post shaft (shade leans violet through ramp), a deep garnet-plum foot section, a pale
// sand-cream frame face and a sun-yellow arch cap, so posts, frame and arch read as distinct values.
// Shaft: pale cream-sand in the sun, a lighter sand mid, pale lilac-rose on shade faces (own warm-tinted mesh).
export const POST = [mix(P.sand, P.white, 0.4).lerp(C(P.sun), 0.08), mix(P.sand, P.white, 0.22).lerp(C(P.coral), 0.06),
  mix(P.violet, P.white, 0.5).lerp(C(P.coral), 0.18)];
export const POST_FOOT = set(mix(P.garnet, P.violet, 0.25).lerp(C(P.coral), 0.2), 0.5, 0.1);
export const FRAME = set(mix(P.sand, P.white, 0.35).lerp(C(P.sun), 0.1), 0.6, 0.3);
export const CAP = set(mix(P.sun, P.coral, 0.12), 0.4, 0.25);
export const BAND_MINT = set(P.mint, 0.5, 0.2);
export const BAND_CORAL = set(P.coral, 0.35, 0.2);
export const BAND_CREAM = set(mix(P.white, P.sand, 0.4).lerp(C(P.sun), 0.12), 0.6, 0.35);
export const BACK_CORAL = set(mix(P.coral, P.sun, 0.1), 0.35, 0.3);
export const BACK_CREAM = set(mix(P.sand, P.sun, 0.3).lerp(C(P.white), 0.15), 0.5, 0.6);
export const WOOD_ALT = plum(set(mix(HONEY, P.sun, 0.18), 0.7, 0.15));
// Back planks: a light board (its shade step stays bright) and a deep board, so the back reads as planks.
// (unused since pass 1)
export const PLANK_LIGHT = set(mix(HONEY, P.sun, 0.55).lerp(C(P.white), 0.1), 0.6, 0.75);
export const PLANK_DEEP = set(mix(HONEY, P.coral, 0.55).lerp(C(P.garnet), 0.2).multiplyScalar(0.9), 0.6, 0.1);
// Carved grooves and plank seams: one ramp step deeper, leaning garnet so it never goes brown-grey.
export const WOOD_DEEP = set(mix(HONEY, P.garnet, 0.3).multiplyScalar(0.85), 0.5, 0.2);
// Upward wood faces (post caps, frame top, ledges) catch the sun.
export const WOOD_TOP = mix(HONEY, P.sun, 0.35).lerp(C(P.white), 0.1);
// Coral paint and the deeper coral bust.
export const PAINT = set(P.coral, 0.3, 0.2);
export const PAINT_DEEP = set(mix(P.coral, P.garnet, 0.32), 0.35, 0.2);
// Warm cream (neutral off-white greys under the ice fill), pre-warmed toward sand and sun.
export const CREAM = set(mix(P.white, P.sand, 0.4).lerp(C(P.sun), 0.12), 0.6, 0.35);
export const SUN = set(P.sun, 0.35, 0.25);
export const STUD = set(mix(P.sun, P.white, 0.3), 0.4, 0.4);
export const SHROOM = set(mix(P.coral, P.garnet, 0.1), 0.35, 0.25);
export const PETAL_MINT = set(mix(P.mint, P.ice, 0.3), 0.5, 0.3);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.25), 0.35, 0.2);
// Iron: deep indigo between electric blue and violet, with a lighter step for bevels.
export const IRON = set(mix(P.blue, P.violet, 0.45).multiplyScalar(0.62), 0.7, 0.2);
export const IRON_HI = set(mix(P.blue, P.violet, 0.35).multiplyScalar(0.86), 0.6, 0.2);
// Lantern panes: hot cream-yellow in every step (the material's emissive does the glowing).
export const GLOW = [mix(P.sun, P.white, 0.55), mix(P.sun, P.white, 0.4), mix(P.sun, P.white, 0.25)];
// Grass mounds and tufts in three values, violet pebbles, cream, sun and ice flowers.
export const GRASS = set(mix(P.grass, P.sun, 0.12), 0.6, 0.2);
export const GRASS_ALT = set(mix(P.grass, P.sun, 0.3), 0.6, 0.2);
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.28).multiplyScalar(0.8), 0.5, 0.2);
export const GRASS_TOP = mix(P.grass, P.sun, 0.35);
export const PEBBLE = set(P.violet, 0.5, 0.2);
export const PETAL = set(mix(P.white, P.sun, 0.3), 0.6, 0.3);
export const PETAL_ICE = set(mix(P.ice, P.mint, 0.2), 0.5, 0.2);
