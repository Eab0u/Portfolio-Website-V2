// Tire stack color sets: [light, mid, shadow] per family. Every shadow comes from ramp() in
// tools/models/lib/shade.mjs, never a hand-picked hex. Electric blue dominates (tires), warm
// cream supports (alternate tires and stripes), coral barriers, a thin sun line, a grass base.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// The lit step sits partway from mid to ramp's light (k), so big sunlit faces stay saturated.
const set = (hex, k = 1) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow]; };

export const BLUE = set(P.blue, 0.3);
export const BLUE_ALT = set(mix(P.blue, P.navy, 0.14), 0.3);
// Cream is pre-warmed toward sun so the cool fill cannot pull it grey-blue.
// Its shadow step is pulled halfway back to the token so shade stays light warm cream, not olive.
const creamSet = (hex) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, 0.1), r.mid, r.mid.clone().lerp(r.shadow, 0.45)]; };
// Cream tires: the lit step is pulled halfway to the offWhite token so they read offWhite, not biscuit.
const offSet = (hex) => { const r = creamSet(hex); return [r[1].clone().lerp(C(P.white), 0.5), r[1], r[2]]; };
export const CREAM = offSet(mix(P.white, P.sun, 0.1));
export const CREAM_ALT = offSet(mix(P.white, P.sun, 0.2));
// Bead lines between sidewall and tread: a darker mid-blue and a toasted tan, both darker than
// their recess band so each tire reads bead (dark), recess (mid), lugs (light).
export const BLUE_BEAD = set("#1f45c9", 0.25);
export const CREAM_BEAD = set("#c08a52", 0.2);
// Lugs on every tire: a mid navy, a clear step darker than the blue band and far from the cream.
export const LUG = set(mix(P.blue, P.navy, 0.55), 0.25);
// Coral is pre-warmed toward sun so shaded faces stay coral, not rose or violet.
// Barrier coral: the shadow step is ramp()'s shadow of a sun-leaning coral, pulled halfway back
// to the token, so shaded faces stay saturated coral (never pure red or brown terracotta).
const coralSet = (hex, k) => {
  const r = ramp(hex), sh = ramp(mix(hex, P.sun, 0.3)).shadow.lerp(r.mid, 0.45);
  return [r.mid.clone().lerp(r.light, k), r.mid, sh];
};
export const CORAL = coralSet(P.coral, 0.3);
export const CORAL_ALT = coralSet(mix(P.coral, P.sun, 0.12), 0.4);
// Darker lower step on each barrier: coral leaning garnet, so the block has a plinth, not one flat tone.
export const CORAL_LOW = coralSet(mix(P.coral, P.garnet, 0.34), 0.2);
// Barrier stripe: cream warmed toward peach and sand, shade from ramp() pulled back to the token so
// shaded faces stay warm sand, never grey-beige. Lives in its own mesh with a soft peach emissive.
const r = ramp(mix(mix(P.white, P.sand, 0.55), P.coral, 0.14));
export const STRIPE = [r.mid.clone().lerp(r.light, 0.15), r.mid, ramp(mix(P.sand, P.coral, 0.3)).mid];
export const SUN = set(P.sun, 0.25);
// Hub holes, lift slots and pins: night blue leaning toward electric blue.
export const DEEP = set(mix(P.navy, P.blue, 0.35), 0.3);
// Seam bead between stacked tires: a darker navy, still leaning blue.
export const SEAM = set(mix(P.navy, P.blue, 0.22), 0.3);
// Sand is pre-warmed toward coral so the cool fill cannot turn it olive.
export const SAND = set(mix(P.sand, P.coral, 0.12), 0.25);
export const GRASS = set(P.grass, 0.3);
export const GRASS_ALT = set(mix(P.grass, P.mint, 0.3), 0.3);
// Darker grass for the raised border, still saturated green.
export const GRASS_DEEP = set(mix(P.grass, P.navy, 0.28), 0.35);
export const MINT = set(P.mint, 0.4);
// Barrier base skirt: a dark violet, shade from ramp().
export const SKIRT = set(mix(P.violet, P.navy, 0.5), 0.3);
// Tread shoulders on each tire's outer top and bottom edge: a darker navy than the lugs.
// Lighter blue edge catch on blue tires' top shoulders, leaning ice (about #6f9bff).
export const EDGE = set(mix(P.blue, P.ice, 0.4), 0.3);
export const SHOULDER = set(mix(P.blue, P.navy, 0.6), 0.3);
// Top tire's upward faces: a mid cream with a small lift, so the lit top settles near offWhite
// instead of blowing out to white.
export const CREAM_TOP = creamSet(mix(P.white, P.sand, 0.3));
