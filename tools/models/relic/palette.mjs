// Relic color sets: [light, mid, shadow], every step from ramp() in lib/shade.mjs.
// Violet cradle dominates, lavender tops and indigo roots carry its value steps, mint and ice glow in the
// core, and sun-yellow is a small accent on the prong caps, ring ends and hub band.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// k: how far the light step goes, e: how much the shadow step is lifted back toward mid.
const set = (hex, k = 1, e = 0) => {
  const r = ramp(hex);
  return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow.clone().lerp(r.mid, e)];
};

// Core: mint upper facets, electric blue lower facets with ice tables, and near-white bevels.
export const MINT = set(mix(P.mint, P.grass, 0.18), 0.5);
export const MINT_TABLE = set(mix(P.mint, P.white, 0.15), 0.6, 0.3);
export const ICE = set(mix(P.ice, P.blue, 0.1), 0.5, 0.5);
export const ICE_DEEP = set(mix(P.blue, P.ice, 0.08), 0.5, 0.3);
export const EDGE = set(mix(P.mint, P.white, 0.7), 0.6, 0.5);
export const HOT = set(mix(P.white, P.mint, 0.38), 0.3, 0.9);
export const HOT_ICE = set(mix(P.white, P.ice, 0.55), 0.3, 0.9);
// Deep waist facets, pale flanks, and the tinted and deep sides of the cut in each table.
export const MINT_PALE = set(mix(P.mint, P.white, 0.3), 0.5, 0.5);
export const BLUE_PALE = set(mix(P.blue, P.ice, 0.4), 0.5, 0.5);
export const MINT_DEEP = set(mix(P.mint, P.grass, 0.55).lerp(C(P.blue), 0.12), 0.3, 0.3);
export const BLUE_DEEP = set(mix(P.blue, P.violet, 0.15), 0.3, 0.4);
export const CUT = [set(mix(P.mint, P.white, 0.35), 0.4, 0.6), set(mix(P.mint, P.grass, 0.45), 0.3, 0.4)];
export const CUT_ICE = [set(mix(P.ice, P.white, 0.2), 0.4, 0.6), set(mix(P.blue, P.ice, 0.3), 0.3, 0.4)];
// Cradle: mid violet body, knuckles and hub, lavender on the prongs' top third only, indigo below.
export const MID = set(mix(P.violet, P.navy, 0.08), 0.12, 0.2);
export const VIOLET_DEEP = set(mix(P.violet, P.navy, 0.22), 0.7, 0.3);
export const VIOLET_LIGHT = set(mix(P.violet, P.white, 0.17), 0.9, 0.3);
export const LIFT = set(mix(P.violet, P.white, 0.1), 0.25, 0.3); // knuckles
export const LAVENDER = set(mix(P.violet, P.white, 0.4), 0.9, 0.1);
export const ROOT = set(mix(P.violet, P.navy, 0.6), 0.4, 0.5); // lower prong arms
export const INDIGO = set(mix(P.violet, P.navy, 0.42), 0.5, 0.4);
// Ring: light periwinkle in two close steps, always paler and bluer than the violet prongs and arms.
export const PERI = set(mix(P.violet, P.ice, 0.36).lerp(C(P.white), 0.05), 0.6, 0.75);
export const DEEP = set(mix(mix(P.violet, P.blue, 0.25), P.ice, 0.24), 0.4, 0.8);
// Accent: sun-yellow leaning to sand.
export const GOLD = set(mix(P.sun, P.sand, 0.35), 0.8, 0.35);
export const GOLD_DEEP = set(mix(P.sun, P.coral, 0.35), 0.6, 0.4);
