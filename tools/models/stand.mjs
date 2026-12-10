// Grandstand block: one short, wide stand with three stepped cream tiers carrying chunky seat bands
// (blue, garnet, blue), sand aisle stairs, banded blue back and sloped side walls with garnet
// rails, a violet roof slab with bunting, two small sun lamps and two plain pennants. It sits on a
// grass base along the long side of a strip of mown pitch. No crest, no text, no real stadium shape.
// Parts live in tools/models/stand/. Run from repo root: node tools/models/stand.mjs
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { walls, blue, garnet, cream, sand, roof, sunny, glow, grass, pitch } from "./stand/shared.mjs";
import { buildBase } from "./stand/base.mjs";
import { buildBody } from "./stand/body.mjs";
import { buildWalls } from "./stand/walls.mjs";
import { buildRoof } from "./stand/roof.mjs";

buildBase();
buildBody();
buildWalls();
buildRoof();

await writeGlb("public/models/stand.glb", "Stand", [
  { soup: walls, name: "Walls", material: material("WallFlat", { roughness: 0.8, emissive: mix(P.blue, P.ice, 0.15), emissiveIntensity: 0.24 }) },
  { soup: blue, name: "BlueSeats", material: material("BlueFlat", { roughness: 0.75, emissive: mix(P.blue, P.ice, 0.2), emissiveIntensity: 0.18 }) },
  { soup: garnet, name: "GarnetSeats", material: material("GarnetFlat", { roughness: 0.75, emissive: mix(P.garnet, P.coral, 0.4), emissiveIntensity: 0.35 }) },
  { soup: cream, name: "Tiers", material: material("CreamFlat", { roughness: 0.85, emissive: mix(P.sun, P.coral, 0.15).lerp(mix(P.white, P.sun, 0.3), 0.5), emissiveIntensity: 0.4 }) },
  { soup: sand, name: "Stairs", material: material("SandFlat", { roughness: 0.85, emissive: mix(P.sand, P.coral, 0.5), emissiveIntensity: 0.4 }) },
  { soup: roof, name: "Roof", material: material("VioletFlat", { roughness: 0.7, emissive: mix(P.violet, P.coral, 0.25), emissiveIntensity: 0.2 }) },
  { soup: sunny, name: "SunTrim", material: material("SunFlat", { roughness: 0.6, emissive: mix(P.sun, P.coral, 0.15), emissiveIntensity: 0.38 }) },
  { soup: glow, name: "LampGlow", material: material("GlowFlat", { roughness: 0.4, emissive: C(P.sun), emissiveIntensity: 1.2 }) },
  { soup: pitch, name: "Pitch", material: material("PitchFlat", { roughness: 0.9, emissive: C(P.grass), emissiveIntensity: 0.12 }) },
  { soup: grass, name: "Base", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.12 }) },
]);
