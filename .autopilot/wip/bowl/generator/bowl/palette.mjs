// Noodle bowl color sets: [light, mid, shade] per family, every step taken from ramp() in
// tools/models/lib/shade.mjs, never a hand-picked hex. Coral dominates (the bowl), sun supports
// (noodles, foot ring and belly band), cream trims the bowl, mint is the garnish accent and
// electric blue chopsticks give the silhouette a contrasting line.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// Lit step: k of the way from mid to ramp's light. Shade step: t of the way from mid to ramp's
// shadow, kept short so the lights (not the albedo) do most of the darkening and shade stays clean.
const set = (hex, k = 1, t = 1) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid, r.mid.clone().lerp(r.shadow, t)]; };
// Top step for upward faces: halfway from mid to the ramp light, so tops brighten without going pastel.
const top = (hex) => { const r = ramp(hex); return r.mid.clone().lerp(r.light, 0.5); };

// Bowl body: three coral steps, plus a lighter coral for alternate facet columns. The ice fill
// adds blue to faces turned from the sun, so the mid and shade steps are ramp colors of coral
// pre-compensated toward sun (warmer, more orange): once lit they land back on saturated coral.
const warm = (hex, t) => mix(hex, P.sun, t);
const coralSet = (hex) => {
  const lit = ramp(hex), mid = ramp(warm(hex, 0.05)), sh = ramp(warm(hex, 0.14));
  return [lit.mid.clone().lerp(lit.light, 0.15), mid.mid.clone().lerp(mid.shadow, 0.12), sh.mid.clone().lerp(sh.shadow, 0.6)];
};
export const CORAL = coralSet(P.coral);
export const CORAL_ALT = coralSet(mix(P.coral, P.white, 0.1));
// Sun band: the foot ring and the belly band.
export const SUN_BAND = set(P.sun, 0.5, 0.3);
// Cream: off-white leaning a touch toward sun and coral so its shade goes warm, never olive or grey.
const CREAM_HEX = mix(P.white, P.sun, 0.18).lerp(C(P.coral), 0.1);
// Lit step stays cream; the mid and shade steps are ramp mids of peach (cream pulled toward coral),
// so the rim and inner wall turn warm peach-coral away from the sun instead of grey-tan.
const peach = (t) => ramp(mix(CREAM_HEX, P.coral, t).lerp(C(P.sun), t * 0.25)).mid;
export const CREAM = [ramp(CREAM_HEX).mid.clone().lerp(ramp(CREAM_HEX).light, 0.7), peach(0.2), peach(0.45)];
export const CREAM_ALT = [ramp(CREAM_HEX).mid, peach(0.28), peach(0.52)];
export const CREAM_TOP = top(CREAM_HEX);
// Noodles: two sun values (light sun and sun-orange) pre-compensated toward coral so the ice fill
// cannot push the shade side to mustard, over a deeper sun-coral nest in a coral-orange broth.
// Top strands: a wide light-to-shade step so their ridges facet as crisply as the bowl.
export const NOODLE = set(mix(P.sun, P.coral, 0.05), 0.8, 0.5);
export const NOODLE_ALT = set(mix(P.sun, P.coral, 0.22), 0.6, 0.4);
// Darker sun-orange for some of the lower strands, so the top layer stands out with depth.
export const NOODLE_DEEP = set(mix(P.sun, P.coral, 0.36), 0.4, 0.4);
export const NOODLE_TOP = top(mix(P.sun, P.coral, 0.05));
export const NOODLE_ALT_TOP = top(mix(P.sun, P.coral, 0.22));
// Broth: a deeper coral-orange than any noodle, stepping darker toward the wall. Upward faces use
// the first step, so every step here is the ramp mid pulled `d` of the way toward its shadow.
const deep = (hex, d) => { const r = ramp(hex), c = r.mid.clone().lerp(r.shadow, d); return [c, c, r.shadow]; };
export const NEST = deep(mix(P.coral, P.sun, 0.3), 0.25);
export const BROTH = deep(mix(P.coral, P.sun, 0.18), 0.4);
export const BROTH_DEEP = deep(mix(P.coral, P.sun, 0.1), 0.6);
// Garnish: mint leaves with a grass-green fold, light mint flecks.
export const MINT = set(P.mint, 0.4);
export const LEAF_FOLD = set(mix(P.mint, P.grass, 0.5), 0.4);
export const VEIN = set(mix(P.mint, P.grass, 0.8), 0.2, 0.5);
export const FLECK = set(P.mint, 0.6, 0.15);
// Chopsticks: electric blue with ice end bands.
export const STICK = set(P.blue, 0.4);
export const STICK_BAND = set(P.ice, 0.4);
