// Race car color sets: [light, mid, shadow] per family. Every shadow comes from ramp() in
// tools/models/lib/shade.mjs (hue-shifted and saturated), never a hand-picked hex.
// Coral dominates, sun yellow supports (nose, wings, rims, rim trims), deep blue is the
// rubber and the openings, mint is the one accent (helmet and rear light).
import { P, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// The lit step sits partway from mid to ramp's light (k), so big sunlit panels stay saturated, not pastel.
const set = (hex, k = 1) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow]; };

export const CORAL = set(P.coral, 0.3);
// Slightly warmer coral for top bevels and the cockpit collar, so the body has a second value.
export const CORAL_ALT = set(mix(P.coral, P.sun, 0.12), 0.45);
export const SUN = set(P.sun, 0.25);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.12), 0.3);
// Tyres in three value steps: electric blue tread (two facet values), an ice bevel row on each
// tread edge, and a darker night-blue sidewall.
export const TREAD = set(P.blue, 0.3);
export const TREAD_ALT = set(mix(P.blue, P.navy, 0.12), 0.3);
export const TREAD_EDGE = set(P.ice, 0.4);
export const TIRE = set(mix(P.navy, P.blue, 0.45), 0.2);
export const INLET = set(P.blue, 0.4);
// Underbody, inlet backs and diffuser: night blue leaning violet, in two values.
export const DEEP = set(mix(P.navy, P.violet, 0.2), 0.3);
export const DEEP_ALT = set(mix(P.navy, P.violet, 0.3), 0.3);
// Garnet for the tail and rear endplates (own mesh with a coral emissive so shade stays red).
export const GARNET = set(P.garnet, 0.5);
export const GARNET_HI = set(mix(P.garnet, P.coral, 0.4), 0.5);
export const MINT_LINE = set(P.mint, 0.5);
export const MINT = set(P.mint);
export const VISOR = set(mix(P.blue, P.ice, 0.35));
export const GLOW = set(mix(P.mint, P.white, 0.2));
