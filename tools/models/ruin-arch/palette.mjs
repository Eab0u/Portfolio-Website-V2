// Ruin arch color sets: [light, mid, shadow], every shadow step from ramp() in lib/shade.mjs.
// Violet dominates, lavender and sand-rose support, mint is the one glowing accent.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// k: how far the light step goes, e: how much the shadow step is lifted back toward mid.
const set = (hex, k = 1, e = 0) => {
  const r = ramp(hex);
  return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow.clone().lerp(r.mid, e)];
};
const val = (hex, dl) => C(hex).offsetHSL(0, 0, dl);

const LAV = mix(P.violet, P.white, 0.42), ROSE = mix(P.sand, P.coral, 0.46).lerp(C(P.white), 0.2);
// Each stone: body, alt (a deeper block of the same hue), rim (bevels, one step up) and chip (broken corners).
const stone = (base, dl, rimLift, e = 0) => ({
  body: set(base, 1, e), alt: set(val(base, dl), 0.8, e), rim: set(mix(base, P.white, rimLift), 0.7, 0.2), chip: set(mix(base, P.white, rimLift * 0.45), 0.6, 0.1),
});
export const VIOLET = stone(P.violet, -0.07, 0.42);
export const LAVENDER = stone(LAV, -0.05, 0.4);
// Sand-rose tops, with the mid and shade steps leaning to violet-rose instead of coral-orange.
const VROSE = mix(ROSE, P.violet, 0.1), rosy = ([l, m]) => [l, m.clone().lerp(VROSE, 0.4), ramp(VROSE).shadow.lerp(VROSE, 0.55)];
const rosen = stone(ROSE, -0.06, 0.4);
export const ROSEN = Object.fromEntries(Object.entries(rosen).map(([k, s]) => [k, rosy(s)]));
// Hue-shift accents: single periwinkle facets on shaded faces, sun warmth on the top of rose stones.
export const PERI = set(mix(P.violet, P.ice, 0.42), 0.5, 0.45);
export const WARM = set(mix(ROSE, P.sun, 0.3), 0.6, 0.4);
// Pillar shafts: lighter, mid and darker violet, all with softened shade steps.
export const SHAFT_LIGHT = set(mix(P.violet, P.white, 0.17), 0.7, 0.3);
export const SHAFT_MID = set(mix(P.violet, P.white, 0.05), 0.7, 0.3);
export const SHAFT_DARK = set(mix(P.violet, P.navy, 0.22), 0.7, 0.4);
// Floating footing rock: deeper violet strata under the paving.
export const ROCK = set(mix(P.violet, P.navy, 0.12).lerp(C(P.white), 0.05), 0.7, 0.35);
export const ROCK_DEEP = set(mix(P.violet, P.navy, 0.3), 0.7, 0.4);
export const ROCK_TOP = set(val(P.violet, -0.03), 0.6, 0.2);
// Seams: mint core with a hot light step.
export const SEAM = [mix(P.mint, P.white, 0.3), C(P.mint), mix(P.mint, P.grass, 0.25)];
// The dark step: deep saturated indigo for the shard tip, plinth sides and shaded shaft walls.
export const INDIGO = set(mix(P.violet, P.navy, 0.68), 0.35, 0.5);
// Darker violet for the broken cores facing the keystone gap, and a warm glint for sunlit top edges.
export const CORE = set(mix(P.violet, P.navy, 0.45), 0.25, 0.5);
export const GLINT = set(mix(P.sand, P.white, 0.4), 0.6, 0.5);
// Upright faces of the big blocks, one step per direction: sun side at the ramp's mid, front halfway to its
// shadow. Tops keep the light step, faces away from the sun keep the shade step.
const flat = (c) => [c, c, c];
export const steps = (hex, e = 0.5) => { const r = ramp(hex); return { sun: flat(r.mid), front: flat(r.shadow.clone().lerp(r.mid, e)) }; };
export const FACE_LAV = steps(mix(P.violet, P.white, 0.27));
export const FACE_VIO = steps(mix(P.violet, P.white, 0.05), 0.55);
export const FACE_MID = steps(mix(P.violet, P.white, 0.2));
export const FACE_DARK = steps(mix(P.violet, P.navy, 0.32));
// Cool chunks: ice nudged toward mint (the fill light pushes ice to denim) and electric blue.
export const ICE = stone(mix(P.ice, P.mint, 0.25), -0.05, 0.4);
export const BLUE = stone(P.blue, -0.05, 0.35);
