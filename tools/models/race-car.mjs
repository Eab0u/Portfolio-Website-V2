// Race car prop: one generic open-wheel racer. A coral tub with a sun-yellow nose and wings, chunky
// electric blue wheels with ice tread bevels and sun rims, sidepods with blue inlets, a mint helmet in a sun-rimmed cockpit,
// a blue diffuser and a small glowing mint rear light. No livery, numbers or marks.
// Nose points +x, wheels stand on y = 0. Parts live in tools/models/race-car/.
// Run from repo root: node tools/models/race-car.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { body, sunny, dark, wine, cool, accent, glow } from "./race-car/shared.mjs";
import { buildBody } from "./race-car/body.mjs";
import { buildPods } from "./race-car/pods.mjs";
import { buildWings } from "./race-car/wings.mjs";
import { buildWheels } from "./race-car/wheels.mjs";

// Build order is fixed (the seeded stream is shared, though no part draws from it yet).
buildBody();
buildPods();
buildWings();
buildWheels();

await writeGlb("public/models/race-car.glb", "RaceCar", [
  { soup: body, name: "Body", material: material("CoralFlat", { roughness: 0.55, emissive: C(P.coral), emissiveIntensity: 0.26 }) },
  { soup: sunny, name: "Wings", material: material("SunFlat", { roughness: 0.55, emissive: C(P.sun), emissiveIntensity: 0.4 }) },
  { soup: dark, name: "Rubber", material: material("BlueFlat", { roughness: 0.8, emissive: mix(P.blue, P.violet, 0.4), emissiveIntensity: 0.15 }) },
  { soup: wine, name: "Garnet", material: material("GarnetFlat", { roughness: 0.55, emissive: C(P.coral), emissiveIntensity: 0.22 }) },
  { soup: cool, name: "Trims", material: material("TrimFlat", { roughness: 0.5, emissive: mix(P.ice, P.mint, 0.5), emissiveIntensity: 0.45 }) },
  { soup: accent, name: "Helmet", material: material("MintFlat", { roughness: 0.4, emissive: C(P.mint), emissiveIntensity: 0.25 }) },
  { soup: glow, name: "RearLight", material: material("GlowFlat", { roughness: 0.3, emissive: C(P.mint), emissiveIntensity: 1.6 }) },
]);
