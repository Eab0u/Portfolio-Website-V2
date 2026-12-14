// Console color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Violet dominates the body (pre-nudged toward coral, shade steps lean lilac, never indigo-black), ice
// carries the glass panel, sun the trims, dials and lever arm, coral the lever knob and cable; the
// buttons, screen wave and antenna bulb are the glowing accents.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };
const LILAC = mix(P.violet, P.white, 0.45).lerp(C(P.coral), 0.1);

export const VIOLET = [mix(P.violet, P.white, 0.2), mix(P.violet, P.coral, 0.08), mix(P.violet, LILAC, 0.3)];
export const VIOLET_DEEP = set(mix(P.violet, P.navy, 0.3).lerp(C(P.garnet), 0.08), 0.5, 0.25);
export const VIOLET_LIGHT = [mix(P.violet, P.white, 0.45), mix(P.violet, P.white, 0.3), LILAC];
export const VIOLET_TOP = C("#c4b4f6");
export const SKIRT = [C("#6e3ac2"), C("#5f3ab0"), C("#503897")];
export const GLOW_ICE = [mix(P.ice, P.white, 0.6), mix(P.ice, P.white, 0.45), mix(P.ice, P.mint, 0.3)];
export const ICE = [mix(P.ice, P.white, 0.1), mix(P.ice, P.blue, 0.12), mix(P.ice, P.blue, 0.3)];
export const ICE_DEEP = set(mix(P.ice, P.blue, 0.35), 0.45, 0.25);
// Sun shade steps go warm orange-gold, never olive.
export const SUN = [ramp(P.sun).light.clone().lerp(C(P.sun), 0.6), C("#ffbe2a"), C("#f08a1c")];
export const MINT = [mix(P.mint, P.white, 0.2), C(P.mint), mix(P.mint, P.blue, 0.3)];
export const NIGHT = [mix(P.navy, P.violet, 0.45), mix(P.navy, P.violet, 0.35), mix(P.navy, P.violet, 0.28)];
export const SUN_DEEP = [mix(P.sun, P.coral, 0.3), mix(P.sun, P.coral, 0.4), mix(P.coral, P.sun, 0.35)];
export const CORAL = set(P.coral, 0.35, 0.25);
export const SLOT = set(mix(P.navy, P.violet, 0.3), 0.4, 0.3);
// Glow sets: hot mint, hot sun and hot coral (their meshes carry the emissive).
export const GLOW_MINT = [mix(P.mint, P.white, 0.35), C(P.mint), mix(P.mint, P.ice, 0.3)];
export const GLOW_SUN = [mix(P.sun, P.white, 0.4), C(P.sun), mix(P.sun, P.white, 0.2)];
export const GLOW_CORAL = [mix(P.coral, P.white, 0.25), C(P.coral), mix(P.coral, P.sun, 0.2)];
export const GRASS = set(mix(P.grass, P.sun, 0.12), 0.6, 0.2);
export const GRASS_ALT = set(mix(P.grass, P.sun, 0.3), 0.6, 0.2);
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.28).multiplyScalar(0.8), 0.5, 0.2);
export const GRASS_TOP = mix(P.grass, P.sun, 0.35);
export const PETAL = set(mix(P.white, P.sun, 0.3), 0.6, 0.3);
export const PEBBLE = set(mix(P.violet, P.coral, 0.1), 0.5, 0.2);
