// Camera color sets: [light, mid, shadow], every step from ramp() in tools/models/lib/shade.mjs.
// Violet dominates the body, reels and upper legs (pre-nudged toward coral so the ice fill does not
// sink it to indigo). Night (navy lifted with violet) supports the lens, panels and lower legs, sun
// trims the collars, hubs and rivets, ice tints the lens glass, and a sun glint is the one glowing accent.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };

export const VIOLET = set(mix(P.violet, P.coral, 0.08), 0.6, 0.35);
export const VIOLET_LIGHT = set(mix(P.violet, P.white, 0.3).lerp(C(P.coral), 0.06), 0.6, 0.35);
export const VIOLET_DEEP = set(mix(P.violet, P.navy, 0.25), 0.5, 0.3);
export const NIGHT = set(mix(P.navy, P.blue, 0.22).lerp(C(P.violet), 0.12), 0.7, 0.3);
export const NIGHT_DEEP = set(mix(P.navy, P.blue, 0.12), 0.5, 0.3);
export const SUN = set(P.sun, 0.35, 0.25);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.3), 0.35, 0.25);
// Lens glass: ice pre-shifted toward mint (the cool fill pushes ice toward denim).
export const BLUE = set(P.blue, 0.6, 0.3);
export const BLUE_DEEP = set(mix(P.blue, P.navy, 0.25), 0.5, 0.3);
export const CORAL = set(mix(P.coral, P.sun, 0.08), 0.4, 0.25);
export const GLASS = set(mix(P.ice, P.mint, 0.3), 0.6, 0.35);
export const GLINT = [mix(P.sun, P.white, 0.2), C(P.sun), mix(P.sun, P.coral, 0.15)];
