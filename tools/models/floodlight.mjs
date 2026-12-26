// Floodlight tower prop: one generic floodlight. A tapered chamfered-square electric blue mast braced by
// four splayed legs with X cross braces, a coral and sun hazard band, a wide garnet ladder stripe with a
// caged ladder up its right face, a violet panel strip, and a head of six deep night lamps (faceted ice
// lenses with off-white centers and sun core rings, night-violet visors with ice edges) in a thick tilted violet frame on a night deck.
// It stands on a two-tier deep blue plinth with garnet and sun tiles, sun bolts and a grass mound.
// Original and generic: no crest, no marks, not modeled on any real stadium.
// Stands on y = 0, centered on x/z, lamp head faces +z. About 2.5 units tall. Parts live in tools/models/floodlight/.
// Run from repo root: node tools/models/floodlight.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { blue, deep, garnet, sunny, lampIce, lampCream, grass, violet, night, coral, lampSun } from "./floodlight/shared.mjs";
import { buildBase } from "./floodlight/base.mjs";
import { buildMast } from "./floodlight/mast.mjs";
import { buildLadder } from "./floodlight/ladder.mjs";
import { buildHead } from "./floodlight/head.mjs";
import { buildHazard } from "./floodlight/hazard.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildBase();
buildMast();
buildLadder();
buildHazard();
buildHead();

await writeGlb("public/models/floodlight.glb", "Floodlight", [
  { soup: blue, name: "Mast", material: material("BlueFlat", { roughness: 0.6, emissive: mix(P.blue, P.ice, 0.2), emissiveIntensity: 0.2 }) },
  { soup: violet, name: "Frame", material: material("VioletFlat", { roughness: 0.6, emissive: mix(P.violet, P.coral, 0.15), emissiveIntensity: 0.28 }) },
  { soup: night, name: "Housings", material: material("NightFlat", { roughness: 0.7, emissive: mix(P.blue, P.violet, 0.4), emissiveIntensity: 0.18 }) },
  { soup: coral, name: "Coral", material: material("CoralFlat", { roughness: 0.6, emissive: C(P.coral), emissiveIntensity: 0.3 }) },
  { soup: deep, name: "Plinth", material: material("DeepFlat", { roughness: 0.7, emissive: mix(P.blue, P.violet, 0.3), emissiveIntensity: 0.18 }) },
  { soup: garnet, name: "Ladder", material: material("GarnetFlat", { roughness: 0.7, emissive: mix(P.garnet, P.coral, 0.4), emissiveIntensity: 0.35 }) },
  { soup: sunny, name: "Trim", material: material("SunFlat", { roughness: 0.5, emissive: mix(P.sun, P.coral, 0.15), emissiveIntensity: 0.32 }) },
  { soup: lampIce, name: "LensIce", material: material("IceGlow", { roughness: 0.3, emissive: mix(P.ice, P.mint, 0.15), emissiveIntensity: 0.6 }) },
  { soup: lampCream, name: "LensCream", material: material("CreamGlow", { roughness: 0.3, emissive: mix(P.white, P.ice, 0.4), emissiveIntensity: 0.7 }) },
  { soup: lampSun, name: "LensCore", material: material("SunGlow", { roughness: 0.3, emissive: C(P.sun), emissiveIntensity: 0.7 }) },
  { soup: grass, name: "Ground", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.12 }) },
]);
