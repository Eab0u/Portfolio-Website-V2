// Noodle bowl prop for a market stall counter: a faceted coral bowl on a sun foot ring with a cream
// sawtooth rim band, chunky sun-yellow noodle strands in an amber-coral broth, two mint
// sprigs with flecks, an egg half and two electric blue chopsticks across the rim.
// Base sits at y = 0, centered on x/z. Parts live in tools/models/bowl/.
// Run from repo root: node tools/models/bowl.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { body, bellyShade, cream, noodles, broth, garnish, sticks, egg, yolk } from "./bowl/shared.mjs";
import { buildBody } from "./bowl/body.mjs";
import { buildNoodles } from "./bowl/noodles.mjs";
import { buildToppings } from "./bowl/toppings.mjs";
import { buildBrothBits } from "./bowl/brothbits.mjs";
import { buildSteam } from "./bowl/steam.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildBody();
buildNoodles();
buildToppings();
buildBrothBits();
buildSteam();

await writeGlb("public/models/bowl.glb", "NoodleBowl", [
  { soup: body, name: "Bowl", material: material("BowlFlat", { roughness: 0.55, emissive: C(P.coral), emissiveIntensity: 0.42 }) },
  { soup: bellyShade, name: "BellyShade", material: material("BellyShadeFlat", { roughness: 0.55, emissive: mix(P.coral, P.garnet, 0.3), emissiveIntensity: 0.55 }) },
  { soup: cream, name: "Cream", material: material("CreamFlat", { roughness: 0.6, emissive: mix(P.coral, P.sun, 0.45), emissiveIntensity: 0.6 }) },
  { soup: noodles, name: "Noodles", material: material("NoodleFlat", { roughness: 0.7, emissive: mix(P.sun, P.coral, 0.3), emissiveIntensity: 0.45 }) },
  { soup: broth, name: "Broth", material: material("BrothFlat", { roughness: 0.85, emissive: mix(P.coral, P.sun, 0.25), emissiveIntensity: 0.12 }) },
  { soup: garnish, name: "Garnish", material: material("GarnishFlat", { roughness: 0.7, emissive: C(P.mint), emissiveIntensity: 0.15 }) },
  { soup: egg, name: "EggWhite", material: material("EggFlat", { roughness: 0.6, emissive: mix(P.white, P.coral, 0.25).lerp(C(P.sun), 0.2), emissiveIntensity: 0.6 }) },
  { soup: yolk, name: "Yolk", material: material("YolkFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.55 }) },
  { soup: sticks, name: "Chopsticks", material: material("StickFlat", { roughness: 0.5, emissive: C(P.ice), emissiveIntensity: 0.25 }) },
]);
