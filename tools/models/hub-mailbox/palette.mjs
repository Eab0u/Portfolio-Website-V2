// Mailbox color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Electric blue dominates the box; mint (shingle roof) and warm cream (envelopes, plaque) support; the
// garnet flag is the one hot accent and the envelope seals are the small glow. Honey wood post,
// a coral bird, grass, flowers and violet pebbles at the foot.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };

// Blue body pre-nudged toward ice so the fill does not push it to indigo; deep bands and an ice door rim.
export const BLUE = set(mix(P.blue, P.ice, 0.08), 0.45, 0.3);
export const BLUE_DEEP = set(mix(P.blue, P.navy, 0.3), 0.5, 0.2);
export const BLUE_LIGHT = set(mix(P.blue, P.ice, 0.35), 0.5, 0.3);
export const SLOT = set(mix(P.navy, P.violet, 0.25), 0.4, 0.3);
// Mint shingles in two values and a sun ridge cap.
export const MINT = set(mix(P.mint, P.grass, 0.15), 0.5, 0.25);
export const MINT_ALT = set(mix(P.mint, P.ice, 0.25), 0.5, 0.25);
export const MINTRIM = set(mix(P.mint, P.ice, 0.3), 0.5, 0.25);
export const MINT_ALT2 = set(mix(P.mint, P.white, 0.25), 0.5, 0.25);
export const MINT_DEEP = set(mix(P.mint, P.blue, 0.35), 0.4, 0.2);
export const SUN = set(P.sun, 0.35, 0.25);
// Trim: shade steps go warm orange-yellow, never olive.
export const TRIM = [mix(P.sun, P.white, 0.2), C(P.sun), mix(P.sun, P.coral, 0.32)];
export const ICE = set(mix(P.ice, P.mint, 0.12), 0.5, 0.3);
export const WHITE = set(mix(P.white, P.sun, 0.12), 0.6, 0.4);
export const CREAM = set(mix(P.white, P.sand, 0.4).lerp(C(P.sun), 0.12), 0.6, 0.35);
export const GARNET = set(P.garnet, 0.45, 0.3);
export const GARNET_HI = set(mix(P.garnet, P.coral, 0.35), 0.5, 0.3);
export const GARNET_EDGE = set(mix(P.garnet, P.navy, 0.25), 0.4, 0.3);
export const CORAL = set(P.coral, 0.35, 0.2);
export const SEAL = [mix(P.sun, P.white, 0.4), mix(P.sun, P.white, 0.25), C(P.sun)];
// Post: the approved signboard recipe. Pale cream-sand shaft with pale lilac-rose shade faces (own warm
// mesh), a plum-violet foot, shelf and braces whose shade leans violet.
const SH = set(mix(P.sand, P.coral, 0.08).lerp(C(P.sun), 0.06), 0.5, 0.35);
// Shade step nudged to warm orange-coral (pass 3 polish), so turned-away post faces never go tan.
export const SHAFT = [SH[0], SH[1], mix(P.sand, P.coral, 0.5).lerp(C(P.sun), 0.1)];
export const PLUM = set(mix(P.violet, P.coral, 0.06), 0.45, 0.25);
export const WOOD = PLUM;
// Shelf underside: a light violet-to-mint step so it never goes dark.
export const UNDER = [mix(P.violet, P.mint, 0.45), mix(P.violet, P.mint, 0.4), mix(P.violet, P.mint, 0.35)];
export const WOOD_DEEP = PLUM;
export const WOOD_TOP = mix(P.violet, P.white, 0.25);
export const GRASS = set(mix(P.grass, P.sun, 0.12), 0.6, 0.2);
export const GRASS_ALT = set(mix(P.grass, P.sun, 0.3), 0.6, 0.2);
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.28).multiplyScalar(0.8), 0.5, 0.2);
export const GRASS_TOP = mix(P.grass, P.sun, 0.35);
export const PEBBLE = set(P.violet, 0.5, 0.2);
export const PETAL = set(mix(P.white, P.sun, 0.3), 0.6, 0.3);
export const PETAL_CORAL = set(mix(P.coral, P.sun, 0.2), 0.4, 0.2);
