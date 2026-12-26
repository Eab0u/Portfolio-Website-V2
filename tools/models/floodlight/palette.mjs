// Floodlight color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Electric blue dominates the mast, legs and lamp frame (pre-nudged toward ice so the fill does not push
// it to indigo). Garnet (pre-warmed toward coral so the cool fill cannot sink it to near black) carries
// the ladder stripe, lamp hoods and plinth tiles; sun yellow trims bolts, collars and rivets. The six
// lamp faces (ice and cream, never neutral off-white) are the one glowing accent.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };

// Mast: three clear value steps (ice-lifted light, blue mid, ramp shadow of a violet-leaning blue).
export const MAST_SET = [mix(P.blue, P.ice, 0.4), mix(P.blue, P.ice, 0.08), ramp(mix(P.blue, P.violet, 0.25)).shadow];
export const BLUE = set(mix(P.blue, P.ice, 0.1), 0.5, 0.35);
export const BLUE_LIGHT = set(mix(P.blue, P.ice, 0.35), 0.5, 0.3);
export const BLUE_DEEP = set(mix(P.blue, P.navy, 0.3).lerp(C(P.violet), 0.08), 0.5, 0.3);
export const GARNET = set(mix(P.garnet, P.coral, 0.22), 0.4, 0.45);
export const GARNET_DEEP = set(mix(P.garnet, P.coral, 0.1), 0.4, 0.45);
export const SUN = set(P.sun, 0.35, 0.25);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.3), 0.35, 0.25);
// Head: violet frame (pre-nudged toward coral so the fill does not sink it to indigo), night housings
// with a darker bezel, night-violet visors, coral hatch, a muted sun and coral hazard pair.
export const VIOLET = set(mix(P.violet, P.coral, 0.08), 0.6, 0.35);
export const VIOLET_DEEP = set(mix(P.violet, P.navy, 0.25), 0.5, 0.3);
export const NIGHT = set(mix(P.navy, P.blue, 0.22).lerp(C(P.violet), 0.12), 0.7, 0.3);
export const BEZEL = set(mix(P.navy, P.blue, 0.12), 0.5, 0.3);
export const CORAL = set(mix(P.coral, P.sun, 0.08), 0.4, 0.25);
export const VISOR = set(mix(P.navy, P.violet, 0.45).lerp(C(P.garnet), 0.15), 0.5, 0.3);
export const HAZARD_SUN = set(mix(P.sun, P.sand, 0.45), 0.3, 0.3);
export const HAZARD_CORAL = set(mix(P.coral, P.sand, 0.3).lerp(C(P.garnet), 0.1), 0.3, 0.3);
export const LENS_SUN = [mix(P.sun, P.white, 0.3), C(P.sun), mix(P.sun, P.coral, 0.15)];
// Lamp lenses: an ice bevel (pre-shifted toward mint, darker ice inner step) round an ice-tinted
// off-white center. Low albedo plus soft emissive so they glow without blowing out to pure white.
// Each lens facet is one flat color (no per-triangle steps, which would checker the small bevels).
const flat = (c) => [c, c.clone(), c.clone()];
export const LENS_EDGE = flat(mix(P.ice, P.mint, 0.15).multiplyScalar(0.92));
export const LENS_STEP = flat(mix(P.ice, P.blue, 0.22).multiplyScalar(0.85));
export const LENS_CENTER = flat(mix(P.white, P.ice, 0.42).lerp(C(P.sun), 0.04).multiplyScalar(0.8));
export const ICE_EDGE = [mix(P.ice, P.mint, 0.15), mix(P.ice, P.mint, 0.2), mix(P.ice, P.blue, 0.2)];
// Ground: grass mound, tufts and violet pebbles.
export const GRASS = set(mix(P.grass, P.sun, 0.12), 0.6, 0.2);
export const GRASS_ALT = set(mix(P.grass, P.sun, 0.3), 0.6, 0.2);
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.28).multiplyScalar(0.8), 0.5, 0.2);
export const PETAL = set(mix(P.white, P.sun, 0.3), 0.6, 0.3);
export const PEBBLE = set(mix(P.violet, P.coral, 0.1), 0.5, 0.2);
