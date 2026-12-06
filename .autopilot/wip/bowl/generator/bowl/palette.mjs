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
// The shade step leans garnet (a ramp of coral pulled toward garnet), lives in its own BellyShade
// mesh with a soft garnet-coral glow, and so reads as deep berry-coral lit instead of dusty brick.
const coralSet = (hex) => {
  const lit = ramp(hex), mid = ramp(warm(hex, 0.04)), sh = ramp(mix(hex, P.garnet, 0.28));
  return [lit.mid.clone().lerp(lit.light, 0.15), mid.mid.clone().lerp(mid.light, 0.1), sh.mid.clone().lerp(sh.shadow, 0.15)];
};
export const CORAL = coralSet(P.coral);
export const CORAL_ALT = coralSet(mix(P.coral, P.white, 0.1));
// A garnet-leaning third column for the narrow belly ring.
export const CORAL_DEEP = coralSet(mix(P.coral, P.garnet, 0.14));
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
export const NOODLE = set(mix(P.sun, P.coral, 0.05), 0.8, 0.95);
export const NOODLE_ALT = set(mix(P.sun, P.coral, 0.22), 0.6, 0.85);
// Darker sun-orange for some of the lower strands, so the top layer stands out with depth.
export const NOODLE_DEEP = set(mix(P.sun, P.coral, 0.36), 0.4, 0.4);
export const NOODLE_TOP = top(mix(P.sun, P.coral, 0.05));
export const NOODLE_ALT_TOP = top(mix(P.sun, P.coral, 0.22));
// Broth: a deeper coral-orange than any noodle, stepping darker toward the wall. Upward faces use
// the first step, so every step here is the ramp mid pulled `d` of the way toward its shadow.
const deep = (hex, d) => { const r = ramp(hex), c = r.mid.clone().lerp(r.shadow, d); return [c, c, r.shadow]; };
// Broth: a warm amber-coral (coral with about 20% sun) held a value step below the noodles, so it
// reads as soup and separates from the garnet-leaning belly. BROTH_LIGHT marks a few lighter facets.
// The dome under the strands is the lightest broth step (amber), so the ramp runs dark at the wall to light at the noodles.
export const NEST = deep(mix(P.coral, P.sun, 0.22), 0.22);
export const BROTH = deep(mix(P.coral, P.sun, 0.2), 0.5);
export const BROTH_DEEP = deep(mix(P.coral, P.garnet, 0.35).lerp(C(P.violet), 0.08), 0.6);
export const BROTH_LIGHT = deep(mix(P.coral, P.sun, 0.3), 0.1);
// Garnish: mint leaves with a grass-green fold, light mint flecks.
export const MINT = set(P.mint, 0.4);
export const LEAF_FOLD = set(mix(P.mint, P.grass, 0.5), 0.4);
export const VEIN = set(mix(P.mint, P.grass, 0.8), 0.2, 0.5);
export const FLECK = set(P.mint, 0.6, 0.15);
// Egg half: a cream white with a sun-orange yolk.
// Its side steps are ramp mids of warmer sun-cream and peach, so the cup never greys under the fill.
// Light step is offWhite itself; mid and shade are ramp mids of peach (offWhite toward coral).
export const EGG_WHITE = [C(P.white), ramp(mix(P.white, P.coral, 0.16)).mid, ramp(mix(P.white, P.coral, 0.3).lerp(C(P.sun), 0.12)).mid];
// Yolk: true sun yellow, own mesh. Fish-cake swirl: coral on offWhite.
export const YOLK = set(P.sun, 0.4, 0.08);
export const FISH_PINK = set(mix(P.coral, P.white, 0.15), 0.5, 0.2);
// Sand strands (pre-compensated toward coral so they never go olive).
export const NOODLE_SAND = set(mix(P.sand, P.white, 0.3).lerp(C(P.coral), 0.05), 0.7, 0.3);
// Chopsticks: electric blue with ice end bands.
// Ice-blue (nudged toward mint so the cool fill cannot push it to denim) with electric blue tips.
export const STICK = set(mix(P.ice, P.mint, 0.15), 0.4, 0.7);
export const STICK_BAND = set(P.blue, 0.4);
// Steam: offWhite steps whose shade goes warm cream (a hint of sun and coral), never beige-grey.
export const STEAM = [C(P.white), mix(P.white, P.sun, 0.12), mix(P.white, P.sun, 0.2).lerp(C(P.coral), 0.08)];
// Rim inner bevel: a lighter cream catch-light row above the darker inner wall.
export const CREAM_BEVEL = [ramp(CREAM_HEX).light, CREAM[0], CREAM[1]];
