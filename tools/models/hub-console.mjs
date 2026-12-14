// Hub console prop (opens "Settings"): a chunky violet control console on four legs. Its slanted deck
// holds an ice glass panel with two sun dials, a glowing mint screen with a sun wave and glowing mint, sun
// and coral buttons; a big sun lever with a coral knob stands on the back deck beside a glowing antenna.
// Sun trims, side vents, rivets, a back hatch with status lights, a coral cable, tufts and flowers at the feet.
// Stands on y = 0, front faces +z. About 1.9 units tall. Parts live in tools/models/hub-console/.
// Named node `lever` (pivot at the base of the arm, upright at rest): rotate it about z to throw it.
// Run from repo root: node tools/models/hub-console.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { violet, glass, sunny, coral, glowMint, glowSun, glowCoral, lever, knob, grass, LEVER_PIVOT } from "./hub-console/shared.mjs";
import { buildLegs } from "./hub-console/legs.mjs";
import { buildBody } from "./hub-console/body.mjs";
import { buildLever } from "./hub-console/lever.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildLegs();
buildBody();
buildLever();

const node = { name: "lever", pivot: LEVER_PIVOT };
await writeGlb("public/models/hub-console.glb", "HubConsole", [
  { soup: grass, name: "Grass", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.1 }) },
  { soup: violet, name: "Body", material: material("VioletFlat", { roughness: 0.6, emissive: mix(P.violet, P.coral, 0.15), emissiveIntensity: 0.28 }) },
  { soup: glass, name: "Glass", material: material("GlassFlat", { roughness: 0.25, emissive: C(P.ice), emissiveIntensity: 0.2 }) },
  { soup: sunny, name: "Sun", material: material("SunFlat", { roughness: 0.5, emissive: mix(P.sun, P.coral, 0.25), emissiveIntensity: 0.42 }) },
  { soup: coral, name: "Coral", material: material("CoralFlat", { roughness: 0.6, emissive: C(P.coral), emissiveIntensity: 0.25 }) },
  { soup: glowMint, name: "GlowMint", material: material("GlowMint", { roughness: 0.3, emissive: C(P.mint), emissiveIntensity: 2.2 }) },
  { soup: glowSun, name: "GlowSun", material: material("GlowSun", { roughness: 0.3, emissive: C(P.sun), emissiveIntensity: 2.2 }) },
  { soup: glowCoral, name: "GlowCoral", material: material("GlowCoral", { roughness: 0.3, emissive: C(P.coral), emissiveIntensity: 2.0 }) },
  { soup: lever, name: "LeverArm", node, material: material("LeverFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.35 }) },
  { soup: knob, name: "LeverKnob", node, material: material("KnobFlat", { roughness: 0.5, emissive: C(P.coral), emissiveIntensity: 0.35 }) },
]);
