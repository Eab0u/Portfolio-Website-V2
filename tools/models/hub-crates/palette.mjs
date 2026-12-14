// Crates color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Four painted crate and barrel colors (coral, electric blue, sun, mint) with deeper frame battens of the
// same hue, contrast straps, cream stencil stamps; a violet stone ring holds the glowing mint and sun pad.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };
const LILAC = mix(P.violet, P.white, 0.45).lerp(C(P.coral), 0.1);
const lilac = (s, t = 0.35) => [s[0], s[1], s[2].clone().lerp(LILAC, t)];

// Coral shade steps go garnet-coral, never mauve; sun shade steps go warm orange, never olive or ochre.
export const CORAL = [ramp(P.coral).light.clone().lerp(C(P.coral), 0.65), C(P.coral), C("#e8504a")];
export const CORAL_DEEP = [mix(P.coral, P.garnet, 0.3), mix(P.coral, P.garnet, 0.42), C("#d93a55")];
export const BLUE = [ramp(mix(P.blue, P.ice, 0.1)).light.clone().lerp(mix(P.blue, P.ice, 0.1), 0.55), mix(P.blue, P.ice, 0.1), C("#3d6af0")];
export const BLUE_DEEP = [mix(P.blue, P.ice, 0.15), mix(P.blue, P.navy, 0.3), C("#2a57d6")];
export const SUN = [C("#fdd771"), C("#ffc23a"), C("#f0702a")];
export const SUN_DEEP = [C("#ff9a30"), C("#f0702a"), C("#d9553a")];
export const MINT = set(mix(P.mint, P.grass, 0.1), 0.5, 0.25);
export const MINT_DEEP = set(mix(P.mint, P.blue, 0.5), 0.45, 0.25);
export const CREAM = set(mix(P.white, P.sand, 0.35).lerp(C(P.sun), 0.12), 0.6, 0.4);
export const BARREL = [mix(P.violet, P.white, 0.18), mix(P.violet, P.coral, 0.06), mix(P.violet, P.garnet, 0.25)];
export const BARREL_ALT = [mix(P.violet, P.white, 0.3), mix(P.violet, P.white, 0.15), mix(P.violet, P.coral, 0.15)];
export const VIOLET = lilac(set(mix(P.violet, P.coral, 0.06), 0.45, 0.25));
export const VIOLET_TOP = mix(P.violet, P.white, 0.3);
export const ICE = set(mix(P.ice, P.mint, 0.12), 0.5, 0.3);
// Pad (glow mesh): mint rings and a sun center, kept light so the mint emissive lifts them to a glow.
export const PAD_MINT = [mix(P.mint, P.blue, 0.25), mix(P.mint, P.blue, 0.35), mix(P.mint, P.blue, 0.45)];
// Pre-shifted toward coral: the mint emissive pulls it back to sun yellow.
export const PAD_SUN = [C("#ffc21a"), C("#ffb000"), C("#ffa000")];
export const PAD_WHITE = [C(P.white), mix(P.white, P.ice, 0.2), mix(P.white, P.ice, 0.4)];
export const GARNET = [C("#ff4a5f"), C("#e8204f"), mix(P.garnet, P.coral, 0.3)];
export const PAD_RIM = [mix(P.mint, P.white, 0.45), mix(P.mint, P.white, 0.3), C(P.mint)];
export const GRASS = set(mix(P.grass, P.sun, 0.12), 0.6, 0.2);
export const GRASS_ALT = set(mix(P.grass, P.sun, 0.3), 0.6, 0.2);
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.28).multiplyScalar(0.8), 0.5, 0.2);
export const GRASS_TOP = mix(P.grass, P.sun, 0.35);
export const PETAL = set(mix(P.white, P.sun, 0.3), 0.6, 0.3);
export const PEBBLE = set(mix(P.violet, P.coral, 0.1), 0.5, 0.2);
