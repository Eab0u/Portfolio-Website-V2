// Noodle bowl prop for a market stall counter: a faceted coral bowl on a sun foot ring with a cream
// sawtooth rim band, ten chunky sun-yellow noodle strands in coral broth, mint leaves, scallion
// rings, cream sesame seeds and two electric blue chopsticks across the rim.
// Base sits at y = 0, centered on x/z. Parts live in tools/models/bowl/.
// Run from repo root: node tools/models/bowl.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { body, cream, noodles, broth, garnish, sticks } from "./bowl/shared.mjs";
import { buildBody } from "./bowl/body.mjs";
import { buildNoodles } from "./bowl/noodles.mjs";
import { buildToppings } from "./bowl/toppings.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildBody();
buildNoodles();
buildToppings();

await writeGlb("public/models/bowl.glb", "NoodleBowl", [
  { soup: body, name: "Bowl", material: material("BowlFlat", { roughness: 0.55, emissive: C(P.coral), emissiveIntensity: 0.25 }) },
  { soup: cream, name: "Cream", material: material("CreamFlat", { roughness: 0.6, emissive: mix(P.coral, P.sun, 0.45), emissiveIntensity: 0.6 }) },
  { soup: noodles, name: "Noodles", material: material("NoodleFlat", { roughness: 0.7, emissive: mix(P.sun, P.coral, 0.3), emissiveIntensity: 0.45 }) },
  { soup: broth, name: "Broth", material: material("BrothFlat", { roughness: 0.85, emissive: C(P.coral), emissiveIntensity: 0.08 }) },
  { soup: garnish, name: "Garnish", material: material("GarnishFlat", { roughness: 0.7, emissive: C(P.mint), emissiveIntensity: 0.15 }) },
  { soup: sticks, name: "Chopsticks", material: material("StickFlat", { roughness: 0.5, emissive: C(P.blue), emissiveIntensity: 0.15 }) },
]);
