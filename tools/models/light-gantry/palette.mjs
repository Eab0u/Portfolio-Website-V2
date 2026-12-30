// Light gantry color sets: [light, mid, shadow], every step from ramp() in lib/shade.mjs.
// Violet dominates in clear value steps, pale mint-cream housings and sun trim support, coral is the one glow.
import { P, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// k: how far the light step goes, e: how much the shadow step is lifted back toward mid.
const set = (hex, k = 0.4, e = 0.3) => {
  const r = ramp(hex);
  return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow.clone().lerp(r.mid, e)];
};

// Violet is pre-warmed toward coral so the cool fill leaves it violet, not indigo.
// The darker tones step toward navy (a plain darker violet turns neon purple).
const tone = (navy, coral) => ramp(mix(mix(P.violet, P.navy, navy), P.coral, coral));
const V1 = tone(0, 0.04), V2 = tone(0.36, 0), V3 = tone(0.72, 0);
// One flat tone per face, whatever the sun angle: the arch picks its tone by face direction instead.
const flat = (c) => [c, c, c];
export const TOP = flat(V1.mid);
export const SIDE = flat(V2.mid);
export const UNDER = flat(V3.mid);
export const EDGE = flat(V1.light);
export const EDGE_LOW = flat(V2.mid.clone().lerp(V3.mid, 0.4));
export const SHOULDER = flat(V1.mid.clone().lerp(V2.mid, 0.35)); // catches light on the dark tier
// Pylon tiers alternate dark and light violet; the base plate is the deepest.
export const TIER_DARK = [V2.mid, V2.mid.clone().lerp(V3.mid, 0.25), V2.mid.clone().lerp(V3.mid, 0.55)];
export const TIER_LIGHT = [V1.mid.clone().lerp(V1.light, 0.3), V1.mid, V1.mid.clone().lerp(V2.mid, 0.4)];
export const DEEP = set(mix(P.violet, P.navy, 0.8), 0.4, 0.4);
export const DEEP_ALT = set(mix(P.violet, P.navy, 0.72), 0.4, 0.4);
// Off-white leans to mint and ice so it never lights grey.
export const PALE = set(mix(P.white, P.mint, 0.42), 0.3, 0.5);
export const PALE_LOW = set(mix(mix(P.mint, P.ice, 0.45), P.white, 0.15), 0.2, 0.3);
export const SUN = set(P.sun, 0.25, 0.4);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.25), 0.3, 0.4);
export const LENS = set(P.coral, 0.2, 0.7);
export const LENS_HOT = set(mix(P.coral, P.sun, 0.28), 0.4, 0.7);
export const PIP = set(P.coral, 0.4, 0.5);
