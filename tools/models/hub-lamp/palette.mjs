// Lamp color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Violet dominates the post and cage (pre-nudged toward coral so the ice fill does not sink it to
// indigo; shade steps stay lilac), sand supports the plinth (pre-warmed toward coral), mint carries
// the climbing vine, and the sun-yellow crystal is the one glowing accent with matching sun collars.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };
const LILAC = mix(P.violet, P.white, 0.45).lerp(C(P.coral), 0.1);

export const VIOLET = [mix(P.violet, P.white, 0.2), mix(P.violet, P.coral, 0.08), mix(P.violet, LILAC, 0.35)];
export const VIOLET_DEEP = set(mix(P.violet, P.navy, 0.3).lerp(C(P.garnet), 0.1), 0.5, 0.2);
export const VIOLET_LIGHT = [mix(P.violet, P.white, 0.45), mix(P.violet, P.white, 0.3), LILAC];
export const SUN = set(P.sun, 0.35, 0.25);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.3), 0.35, 0.25);
// Crystal: hot cream-yellow tips, sun body, amber lower facets (the emissive makes all of it glow).
// Crystal: pale tips, sun body, deep amber lower facets (three clear steps; the emissive is low so they survive bloom).
export const CRYSTAL_TIP = [C("#fff2a8"), C("#fff2a8"), mix(P.sun, P.white, 0.3)];
export const CRYSTAL = [C(P.sun), C(P.sun), mix(P.sun, P.coral, 0.15)];
export const CRYSTAL_LOW = [C("#e08a1e"), C("#e08a1e"), mix(P.coral, P.sun, 0.35)];
export const FIREFLY = [mix(P.sun, P.white, 0.2), C(P.sun), mix(P.sun, P.coral, 0.2)];
// Sand plinth pre-warmed toward coral and sun (plain sand goes olive under the fill), coral tile band.
export const SAND = set(mix(P.sand, P.coral, 0.12).lerp(C(P.sun), 0.1), 0.5, 0.3);
export const SAND_ALT = set(mix(P.sand, P.sun, 0.22), 0.5, 0.3);
export const SAND_DEEP = set(mix(P.sand, P.coral, 0.35).multiplyScalar(0.9), 0.4, 0.25);
export const SAND_TOP = mix(P.sand, P.white, 0.3).lerp(C(P.sun), 0.12);
export const TILE = set(mix(P.coral, P.sun, 0.1), 0.35, 0.2);
export const TILE_MINT = set(mix(P.mint, P.ice, 0.2), 0.5, 0.2);
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.28).multiplyScalar(0.8), 0.5, 0.2);
export const MINT = set(mix(P.mint, P.grass, 0.25), 0.5, 0.2);
export const LEAF = set(mix(P.grass, P.mint, 0.35), 0.5, 0.2);
export const LEAF_ALT = set(mix(P.grass, P.sun, 0.25), 0.5, 0.2);
export const BLOOM = set(mix(P.coral, P.sun, 0.15), 0.35, 0.2);
export const GRASS = set(mix(P.grass, P.sun, 0.12), 0.6, 0.2);
export const GRASS_ALT = set(mix(P.grass, P.sun, 0.3), 0.6, 0.2);
export const PETAL = set(mix(P.white, P.sun, 0.3), 0.6, 0.3);
export const PETAL_ICE = set(mix(P.ice, P.mint, 0.2), 0.5, 0.2);
export const PEBBLE = set(mix(P.violet, P.coral, 0.1), 0.5, 0.2);
