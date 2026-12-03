// Tire stack color sets: [light, mid, shadow] per family. Every shadow comes from ramp() in
// tools/models/lib/shade.mjs, never a hand-picked hex. Electric blue dominates (tires), warm
// cream supports (alternate tires and stripes), coral barriers, a thin sun line, a grass base.
import { P, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// The lit step sits partway from mid to ramp's light (k), so big sunlit faces stay saturated.
const set = (hex, k = 1) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow]; };

export const BLUE = set(P.blue, 0.3);
export const BLUE_ALT = set(mix(P.blue, P.navy, 0.14), 0.3);
// Cream is pre-warmed toward sun so the cool fill cannot pull it grey-blue.
// Its shadow step is pulled halfway back to the token so shade stays light warm cream, not olive.
const creamSet = (hex) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, 0.1), r.mid, r.mid.clone().lerp(r.shadow, 0.45)]; };
export const CREAM = creamSet(mix(P.white, P.sun, 0.14));
export const CREAM_ALT = creamSet(mix(P.white, P.sun, 0.24));
// Bead lines between sidewall and tread: a darker mid-blue and a darker warm off-white.
export const BLUE_BEAD = set("#1f45c9", 0.25);
export const CREAM_BEAD = creamSet(mix("#d9d2bf", P.sand, 0.25));
// Cream-tire lug tops lean sand so the tread reads warmer than the sidewall.
export const CREAM_LUG = creamSet(mix(P.sand, P.white, 0.3));
// Recessed sidewall bands: a mid-value blue and a mid sand, between the bead and the lug values.
export const BLUE_MID = set(mix(P.blue, "#1f45c9", 0.5), 0.25);
export const SAND_MID = creamSet(mix(P.sand, P.coral, 0.05));
// Coral is pre-warmed toward sun so shaded faces stay coral, not rose or violet.
// Barrier coral: the shadow step is ramp()'s shadow of a sun-leaning coral, pulled halfway back
// to the token, so shaded faces stay saturated coral (never pure red or brown terracotta).
const coralSet = (hex, k) => {
  const r = ramp(hex), sh = ramp(mix(hex, P.sun, 0.3)).shadow.lerp(r.mid, 0.45);
  return [r.mid.clone().lerp(r.light, k), r.mid, sh];
};
export const CORAL = coralSet(P.coral, 0.3);
export const CORAL_ALT = coralSet(mix(P.coral, P.sun, 0.12), 0.4);
export const SUN = set(P.sun, 0.25);
// Hub holes, lift slots and pins: night blue leaning toward electric blue.
export const DEEP = set(mix(P.navy, P.blue, 0.35), 0.3);
// Sand is pre-warmed toward coral so the cool fill cannot turn it olive.
export const SAND = set(mix(P.sand, P.coral, 0.12), 0.25);
export const SAND_ALT = set(mix(P.sand, P.coral, 0.2), 0.25);
export const GRASS = set(P.grass, 0.3);
export const GRASS_ALT = set(mix(P.grass, P.mint, 0.3), 0.3);
// Darker grass for the raised border, still saturated green.
export const GRASS_DEEP = set(mix(P.grass, P.navy, 0.28), 0.35);
export const MINT = set(P.mint, 0.4);
