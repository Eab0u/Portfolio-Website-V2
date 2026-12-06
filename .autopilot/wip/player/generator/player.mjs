// Generic faceless footballer: one chunky low-poly runner in mid-stride, a solid electric blue shirt (sun hem and collar band, pale-blue yoke) and
// plain warm cream off-white shorts (no stripes, trim, numbers or crest), sand skin, a violet hair cap, solid coral
// socks, sun sock cuffs, violet wedge boots with sand soles and thin mint side seams, on a grass tuft base with sun flowers. No real kits.
// Base sits at y = 0, the runner faces +x. Parts live in tools/models/player/.
// Run from repo root: node tools/models/player.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { shirt, pale, skin, sock, dark, hair, glow, trim, sole, mint, grass } from "./player/shared.mjs";
import { buildBase, buildTufts } from "./player/base.mjs";
import { PALE_SUN, PALE_SHADE, SKIN_SUN } from "./player/palette.mjs";
import { buildLegs } from "./player/legs.mjs";
import { buildTorso } from "./player/torso.mjs";
import { buildHead } from "./player/head.mjs";

// Build order is fixed: every part draws from one seeded random stream.
pale.sunSteps = PALE_SUN;
pale.shadeSteps = PALE_SHADE;
skin.sunSteps = SKIN_SUN;
buildBase();
buildLegs();
buildTorso();
buildHead();
buildTufts();

await writeGlb("public/models/player.glb", "Footballer", [
  { soup: grass, name: "Grass", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.1 }) },
  { soup: shirt, name: "Shirt", material: material("ShirtFlat", { roughness: 0.7, emissive: C(P.blue), emissiveIntensity: 0.3 }) },
  { soup: pale.warm, name: "ShortsSun", material: material("CreamSunFlat", { roughness: 0.8, emissive: mix(P.white, P.sun, 0.1).lerp(C(P.coral), 0.1), emissiveIntensity: 0.46 }) },
  { soup: pale.cool, name: "ShortsMid", material: material("ShortsMidFlat", { roughness: 0.8, emissive: mix(P.white, P.coral, 0.22).lerp(C(P.sun), 0.12), emissiveIntensity: 0.58 }) },
  { soup: pale.shade, name: "ShortsShade", material: material("ShortsShadeFlat", { roughness: 0.8, emissive: mix(P.white, P.coral, 0.25).lerp(C(P.violet), 0.12), emissiveIntensity: 0.55 }) },
  { soup: skin.warm, name: "Skin", material: material("SkinFlat", { roughness: 0.8, emissive: mix(P.sand, P.coral, 0.6), emissiveIntensity: 0.5 }) },
  { soup: skin.cool, name: "SkinShade", material: material("SkinShadeFlat", { roughness: 0.8, emissive: mix(P.sand, P.coral, 0.35), emissiveIntensity: 0.45 }) },
  { soup: sock, name: "Socks", material: material("SockFlat", { roughness: 0.8, emissive: mix(P.coral, P.garnet, 0.2), emissiveIntensity: 0.45 }) },
  { soup: dark, name: "Boots", material: material("BootFlat", { roughness: 0.6, emissive: C(P.violet), emissiveIntensity: 0.15 }) },
  { soup: sole, name: "Soles", material: material("SoleFlat", { roughness: 0.7, emissive: mix(P.sand, P.coral, 0.25), emissiveIntensity: 0.45 }) },
  { soup: hair, name: "Hair", material: material("HairFlat", { roughness: 0.6, emissive: C(P.violet), emissiveIntensity: 0.18 }) },
  { soup: mint, name: "Laces", material: material("MintFlat", { roughness: 0.6, emissive: C(P.mint), emissiveIntensity: 0.2 }) },
  { soup: trim, name: "ShirtTrim", material: material("TrimFlat", { roughness: 0.6, emissive: mix(P.sun, P.coral, 0.15), emissiveIntensity: 0.6 }) },
  { soup: glow, name: "SunAccents", material: material("SunFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.35 }) },
]);
