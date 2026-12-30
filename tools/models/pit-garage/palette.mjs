// Pit garage color sets: [light, mid, shadow], every step from ramp() in lib/shade.mjs.
// Ice walls dominate, violet roof and floors plus coral doors and plinths support, sun-yellow is the
// canopy edge and small handles, mint is the one glow.
import { P, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// k: how far the light step goes, e: how much the shadow step is lifted back toward mid.
const set = (hex, k = 0.4, e = 0.3) => {
  const r = ramp(hex);
  return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow.clone().lerp(r.mid, e)];
};

// Ice is pre-shifted toward mint so the cool fill leaves it ice, not denim.
export const ICE = set(mix(P.ice, P.mint, 0.22), 0.1, 0.25);
export const ICE_HI = set(mix(P.ice, P.white, 0.3), 0.4, 0.4);
export const ICE_LOW = set(mix(mix(P.ice, P.blue, 0.22), P.mint, 0.15), 0.2, 0.3);
// Violet is pre-warmed toward coral so it stays violet, not indigo.
export const VIOLET = set(mix(P.violet, P.coral, 0.08), 0.25, 0.35);
export const VIOLET_ALT = set(mix(mix(P.violet, P.white, 0.14), P.coral, 0.08), 0.3, 0.35);
export const LAVENDER = set(mix(mix(P.violet, P.white, 0.42), P.coral, 0.06), 0.4, 0.35);
export const INDIGO = set(mix(P.violet, P.navy, 0.5), 0.3, 0.4);
export const INDIGO_ALT = set(mix(P.violet, P.navy, 0.36), 0.3, 0.4);
export const DEEP = set(mix(P.violet, P.navy, 0.66), 0.3, 0.5);
export const CORAL = set(P.coral, 0.25, 0.35);
export const CORAL_HI = set(mix(P.coral, P.sun, 0.22), 0.5, 0.4);
export const CORAL_LOW = set(mix(P.coral, P.garnet, 0.35), 0.3, 0.4);
export const SUN = set(P.sun, 0.25, 0.4);
export const SUN_DEEP = set(mix(P.sun, P.coral, 0.25), 0.3, 0.4);
export const TIRE = set(mix(P.blue, P.navy, 0.4), 0.4, 0.4);
export const TREAD = set(mix(P.blue, P.navy, 0.15), 0.4, 0.4);
export const GLASS = set(mix(P.blue, P.ice, 0.45), 0.5, 0.5);
export const GLASS_HI = set(mix(P.ice, P.blue, 0.12), 0.5, 0.5);
export const MINT = set(mix(P.mint, P.grass, 0.15), 0.3, 0.7);
