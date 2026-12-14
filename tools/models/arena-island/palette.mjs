// Arena island colors. Shared strata (coral earth, ice-teal band, violet rock, spikes, crystals, flora)
// plus ONE variant table: every variant is a palette swap of the same geometry.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";
export { P, C, mix };

// [light, mid, shadow] from ramp(), so shadows stay hue-shifted and saturated.
export const set3 = (c) => { const r = ramp(c); return [r.light, r.mid, r.shadow]; };
const val = (c, dl) => C(c).offsetHSL(0, 0, dl);

// Strata under the lip: peach-coral earth band, an ice-teal band, then violet rock tiers.
export const EARTH = [ramp(mix(P.coral, P.sun, 0.3)).mid, C(P.coral), ramp(mix(P.coral, P.garnet, 0.2)).mid];
// Deeper garnet-coral step for the lower earth strip and the cracks.
export const EARTH3 = [ramp(mix(P.coral, P.garnet, 0.25)).mid, ramp(mix(P.coral, P.garnet, 0.55)).mid, C(P.garnet)];
// Orange rock chunks: light, mid and dark column sets so each chunk reads as faceted rock.
export const CHUNKL = [ramp(mix(P.sand, P.coral, 0.12)).mid, ramp(mix(P.sand, P.coral, 0.3)).mid, ramp(mix(P.sand, P.coral, 0.55)).mid];
export const CHUNKM = [ramp(mix(P.sand, P.coral, 0.3)).mid, ramp(mix(P.sand, P.coral, 0.5)).mid, C(P.coral)];
export const CHUNKD = [ramp(mix(P.coral, P.sun, 0.1)).mid, ramp(mix(P.coral, P.garnet, 0.12)).mid, ramp(mix(P.coral, P.garnet, 0.3)).mid];
// Dark shadow teal for the thin stretches of the teal band; light orange ring over the bottom band.
export const ICETD = [ramp(mix(P.mint, P.blue, 0.2)).mid.multiplyScalar(0.72), ramp(mix(P.mint, P.blue, 0.28)).mid.multiplyScalar(0.66), ramp(mix(P.mint, P.violet, 0.3)).mid.multiplyScalar(0.6)];
// Mid teal facet step for the lens patches (alternates with the light steps).
export const ICETF = [ramp(mix(P.mint, P.blue, 0.1)).mid.multiplyScalar(0.84), ramp(mix(P.mint, P.blue, 0.18)).mid.multiplyScalar(0.76), ramp(mix(P.mint, P.blue, 0.28)).mid.multiplyScalar(0.7)];
export const PEACHL = [ramp(mix(P.coral, P.sun, 0.55)).light, ramp(mix(P.coral, P.sun, 0.45)).mid, ramp(mix(P.coral, P.sun, 0.3)).mid];
export const EARTH2 = [ramp(mix(P.coral, P.sun, 0.45)).mid, ramp(mix(P.coral, P.sun, 0.15)).mid, ramp(mix(P.coral, P.garnet, 0.35)).mid];
// Ice-teal: pre-shifted toward mint, because the cool fill light pushes ice toward denim.
const AQUA = mix(P.mint, P.ice, 0.35);
export const ICET = [ramp(mix(P.mint, P.ice, 0.2)).mid.multiplyScalar(0.9), ramp(mix(P.mint, P.blue, 0.12)).mid.multiplyScalar(0.76), ramp(mix(P.mint, P.blue, 0.25)).mid.multiplyScalar(0.7)];
const VM = mix(P.violet, P.navy, 0.05);
export const VHI = [val(VM, 0.24), val(VM, 0.13), val(VM, -0.04)];
export const VIOLET = [val(VM, 0.15), VM, val(VM, -0.16)];
export const VDARK = [val(VM, 0.03), val(VM, -0.1), val(mix(VM, P.blue, 0.25), -0.22)];
// Chunky sand band between violet tiers (the hub island's stone lip), peach-leaning so it never goes olive.
export const SANDB = [ramp(mix(P.sand, P.white, 0.3)).mid, ramp(P.sand).mid, ramp(mix(P.sand, P.coral, 0.4)).mid];
export const LEDGE = ramp(mix(P.mint, P.ice, 0.45)).light;
// Ledge rims are their own set, so only real ledges catch the ice highlight (crease facets stay violet).
export const VLEDGE = [val(VM, 0.14), val(VM, 0.05), val(VM, -0.06)];
// Hanging spikes: garnet root, coral body, peach point.
export const GARNET = set3(mix(P.garnet, P.coral, 0.35));
export const SPIKE = [ramp(P.coral).light, C(P.coral), ramp(mix(P.coral, P.garnet, 0.2)).mid];
export const PEACH = set3(mix(P.coral, P.sun, 0.4));
// Bottom cone: warm orange steps (never red-brown in shade).
export const CONE = [ramp(mix(P.coral, P.sun, 0.5)).mid, ramp(mix(P.coral, P.sun, 0.28)).mid, C(P.coral)];
// Glow: mint root to ice point (the hub island's crystals); sun dots on mushroom caps.
export const CRYSTAL = [C(P.mint), mix(P.mint, P.ice, 0.45), mix(P.ice, P.white, 0.35)];
export const SUN = C(P.sun);
// Rim props: cream sand boulders, lilac rocks, coral mushroom caps on cream stems, leaf stems.
export const STONE = [ramp(mix(P.sand, P.white, 0.45)).mid, ramp(mix(P.sand, P.white, 0.15)).mid, ramp(mix(P.sand, P.coral, 0.35)).mid];
export const LILAC = set3(mix(P.violet, P.white, 0.3));
export const CAP = [ramp(mix(P.coral, P.sun, 0.25)).mid, C(P.coral), ramp(mix(P.coral, P.garnet, 0.4)).mid];
export const STEM = [ramp(mix(P.white, P.sun, 0.18)).mid, ramp(mix(P.sand, P.white, 0.6)).mid, ramp(mix(P.sand, P.coral, 0.2)).mid];
export const LEAF = set3(mix(P.grass, P.mint, 0.3));
// Flower petals (cream, sun, coral-pink, lilac, ice) and their centers.
export const PETALS = [mix(P.white, P.sun, 0.3), C(P.sun), mix(P.coral, P.white, 0.12), mix(P.violet, P.white, 0.25), mix(P.ice, P.blue, 0.15)];
export const HEARTS = [C(P.coral), C(P.sun), C(P.sun), C(P.sun), C(P.coral)];

// THE variant table. top: ground base, hi: sunlit facet tint, cool: shadow lean, light/dark/tint: patch
// colors (meadow, moss, clover), lip: rim ring, tuft: grass tufts, stud: rim crystal glow (root, mid, point).
export const VARIANTS = {
  grass: { file: "arena-island", top: mix(P.grass, P.blue, 0.06), hi: mix(P.grass, P.mint, 0.3).lerp(C(P.sun), 0.12), cool: mix(P.grass, P.blue, 0.22),
    light: mix(P.grass, P.mint, 0.32), dark: mix(P.grass, mix(P.blue, P.violet, 0.4), 0.26), tint: mix(P.mint, P.grass, 0.3),
    lip: P.sand, lipGlow: mix(P.sand, P.coral, 0.5), tuft: P.grass, stud: [P.mint, mix(P.mint, P.ice, 0.5), P.ice] },
  sand: { file: "arena-island-sand", top: mix(P.sand, P.coral, 0.08), hi: mix(P.sand, P.white, 0.4), cool: mix(P.sand, P.coral, 0.3),
    light: mix(P.sand, P.white, 0.55), dark: mix(P.sand, P.coral, 0.45), tint: mix(P.sand, P.sun, 0.45),
    lip: P.coral, lipGlow: P.coral, tuft: mix(P.grass, P.sun, 0.2), stud: [P.sun, mix(P.sun, P.white, 0.4), P.white] },
  slate: { file: "arena-island-slate", top: mix(mix(P.blue, P.violet, 0.5), P.navy, 0.3).lerp(C(P.white), 0.16), hi: mix(mix(P.blue, P.violet, 0.5), P.ice, 0.45),
    cool: mix(mix(P.blue, P.violet, 0.6), P.navy, 0.4), light: mix(mix(P.blue, P.violet, 0.4), P.ice, 0.3),
    dark: mix(mix(P.blue, P.violet, 0.6), P.navy, 0.5), tint: mix(P.violet, P.white, 0.3),
    lip: P.coral, lipGlow: P.coral, tuft: P.mint, stud: [P.coral, P.sun, mix(P.sun, P.white, 0.5)] },
  coral: { file: "arena-island-coral", top: mix(P.coral, P.sand, 0.3), hi: mix(P.sand, P.coral, 0.35), cool: mix(P.coral, P.violet, 0.22),
    light: mix(P.sand, P.coral, 0.2), dark: mix(P.coral, P.violet, 0.3), tint: mix(P.coral, P.sun, 0.4),
    lip: P.sand, lipGlow: mix(P.sand, P.coral, 0.5), tuft: P.grass, stud: [P.sun, mix(P.sun, P.white, 0.4), P.white] },
};

// Ground steps for a variant: [0 sunlit, 1 light, 2 mid, 3 shadow, 4 deep] per patch kind, ramp-built.
export function groundSets(v) {
  const steps = (base, hi, cool) => [ramp(hi).mid, ramp(base).light, C(base), ramp(cool).shadow.lerp(ramp(base).shadow, 0.35),
    ramp(mix(cool, P.violet, 0.15)).shadow.multiplyScalar(0.9)];
  return {
    base: steps(v.top, v.hi, v.cool),
    meadow: steps(v.light, mix(v.light, P.white, 0.22), v.top),
    moss: steps(v.dark, v.top, mix(v.dark, P.violet, 0.15)),
    clover: steps(v.tint, mix(v.tint, P.white, 0.2), v.cool),
  };
}
// Lip: [sunlit, light, mid, darker coral-peach, saturated coral shadow] (a violet mix here went mauve).
export const lipSet = (v) => [ramp(mix(v.lip, P.white, 0.3)).mid, ramp(v.lip).mid, ramp(mix(v.lip, P.coral, 0.25)).mid,
  ramp(mix(v.lip, P.coral, 0.5)).mid.multiplyScalar(0.86), ramp(mix(v.lip, P.coral, 0.7)).mid.multiplyScalar(0.84)];
export const tuftSets = (v) => [set3(v.tuft), set3(mix(v.tuft, P.blue, 0.18)), set3(mix(v.tuft, P.mint, 0.45))];
