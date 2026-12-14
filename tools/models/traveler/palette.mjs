// Traveler color sets [top, side, under] (TopSoup steps faces by how much they face up) and materials.
// Electric blue coat dominates; coral (hood, pack) and mint (scarf, mittens) support; sun trims and one
// glowing sun lantern; violet and garnet accents. Shadows come from ramp(), never hand-picked. Albedos
// are pre-compensated for the cool ice fill: blue nudged to ice, coral to garnet, sand to amber, cream warm.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";
import { material } from "../lib/export.mjs";

const set = (c) => { const r = ramp(c); return [r.light, r.mid, r.shadow]; };
// ramp() with the top step swapped and the under step eased back toward the side, so undersides stay hued.
const soft = (c, top, ease = 0.5) => { const r = ramp(c); return [C(top), r.mid, mix(r.shadow, r.mid, ease)]; };

// Coat: blue nudged toward ice (the fill pushes plain blue to indigo); shoulders take an ice-blue top.
export const COAT = soft(mix(P.blue, P.ice, 0.06), mix(P.blue, P.ice, 0.34));
export const COAT_DEEP = soft(mix(P.blue, P.navy, 0.18), mix(P.blue, P.ice, 0.12));
// Hood knit: coral pre-shifted toward garnet, with a second rib tone one step deeper.
const CORAL = mix(P.coral, P.garnet, 0.12);
export const KNIT = soft(CORAL, mix(P.coral, P.sun, 0.2));
export const KNIT_RIB = soft(mix(P.coral, P.garnet, 0.3), mix(P.coral, P.sun, 0.08));
// Pack canvas: the same coral family; its flap a deeper garnet-coral.
// Pack body garnet (warmed a touch toward coral so it holds red under the fill), so it separates from the
// coral hood at the chase camera; the lid and flap take the lighter coral.
export const PACK = soft(mix(P.garnet, P.coral, 0.18), mix(P.garnet, P.coral, 0.45));
export const FLAP = soft(mix(P.coral, P.sun, 0.06), mix(P.coral, P.sun, 0.28));
// Boots and straps: garnet warmed toward coral so they hold red, not black, under the fill.
export const GARNET = soft(mix(P.garnet, P.coral, 0.28), mix(P.garnet, P.coral, 0.55));
export const BLUSH = soft(mix(P.coral, P.white, 0.3), mix(P.coral, P.white, 0.4), 0.8);
export const MOUTH = set(mix(P.garnet, P.navy, 0.3));
// Sun trims and pompom: ramp() top, the token, and a warm amber under (a ramp() shadow of sun lands olive).
export const SUN = [ramp(P.sun).light, C(P.sun), mix(P.sun, P.coral, 0.4)];
export const POM = [mix(P.sun, P.white, 0.22), C(P.sun), mix(P.sun, P.coral, 0.3)];
// Cream fleece (hood rim, cuffs): warm, never neutral off-white (that greys under the fill).
const CREAM = mix(P.white, P.sun, 0.16).lerp(C(P.coral), 0.05);
export const FLEECE = [mix(CREAM, P.white, 0.4), CREAM, mix(CREAM, P.sand, 0.5)];
// Skin: sand warmed toward amber, so it stays peach and never olive.
const AMBER = mix(P.sand, P.coral, 0.3);
export const SKIN = [mix(P.sand, P.coral, 0.1), mix(P.sand, P.coral, 0.2), AMBER];
// Mint scarf and mittens, with a deeper rib tone.
export const MINT = soft(P.mint, mix(P.mint, P.white, 0.3));
export const MINT_RIB = soft(mix(P.mint, P.grass, 0.3), mix(P.mint, P.white, 0.1));
// Violet: deep violet trousers and soles, a brighter violet bedroll and lantern frame, navy eyes.
export const TROUSER = soft(mix(P.violet, P.navy, 0.45), mix(P.violet, P.navy, 0.2));
export const BEDROLL = soft(mix(P.violet, P.ice, 0.08), mix(P.violet, P.white, 0.3));
export const FRAME = set(mix(P.violet, P.navy, 0.2));
export const EYE = [mix(P.navy, P.violet, 0.2), C(P.navy), C(P.navy)];
export const LAMP = [C(P.sun), C(P.sun), C(P.sun)];

// Materials, one per key, shared by every node; each emissive tint counters the cool fill on its surfaces.
export const MATS = {
  coat: material("CoatFlat", { roughness: 0.7, emissive: mix(P.blue, P.ice, 0.2), emissiveIntensity: 0.3 }),
  coral: material("CoralFlat", { roughness: 0.75, emissive: C(P.coral), emissiveIntensity: 0.34 }),
  mint: material("MintFlat", { roughness: 0.75, emissive: C(P.mint), emissiveIntensity: 0.25 }),
  sun: material("SunFlat", { roughness: 0.7, emissive: mix(P.sun, P.coral, 0.12), emissiveIntensity: 0.5 }),
  skin: material("SkinFlat", { roughness: 0.8, emissive: mix(P.sand, P.coral, 0.55), emissiveIntensity: 0.45 }),
  violet: material("VioletFlat", { roughness: 0.7, emissive: C(P.violet), emissiveIntensity: 0.2 }),
  glow: material("LanternGlow", { roughness: 0.4, emissive: C(P.sun), emissiveIntensity: 1.6 }),
};
