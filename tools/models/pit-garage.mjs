// Pit garage prop: one open-front garage with two bays. Ice walls on a coral plinth, a violet ribbed
// roof that slopes to both sides and kinks out into a front canopy with a sun-yellow edge, and a glowing
// mint light strip under it. Coral roll-up doors hang part way down; tool chest, bench, tire rack,
// side door, windows and roof vent reward a close look. No text, numbers, logos or marks.
// Stands on y = 0, open front faces +z, about 3.9 wide and 2.7 tall. Parts live in tools/models/pit-garage/.
// Run from repo root: node tools/models/pit-garage.mjs (GLB is uncompressed, no Draco here).
import { P, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { ice, violet, indigo, coral, sunny, rubber, glass, glow } from "./pit-garage/shared.mjs";
import { buildBase } from "./pit-garage/base.mjs";
import { buildWalls } from "./pit-garage/walls.mjs";
import { buildRoof, buildRoofProps } from "./pit-garage/roof.mjs";
import { buildCanopy, buildDoors } from "./pit-garage/front.mjs";
import { buildInterior } from "./pit-garage/interior.mjs";
import { buildSides, buildRear } from "./pit-garage/outside.mjs";

buildBase();
buildWalls();
buildRoof();
buildRoofProps();
buildCanopy();
buildDoors();
buildInterior();
buildSides();
buildRear();

const mat = (name, emissive, emissiveIntensity, roughness = 0.7) => material(name, { roughness, emissive, emissiveIntensity });
await writeGlb("public/models/pit-garage.glb", "PitGarage", [
  { soup: ice, name: "IceWalls", material: mat("IceFlat", mix(P.ice, P.mint, 0.45), 0.3) },
  { soup: violet, name: "VioletRoof", material: mat("VioletFlat", mix(P.violet, P.coral, 0.2), 0.26) },
  { soup: indigo, name: "IndigoFloor", material: mat("IndigoFlat", mix(P.violet, P.coral, 0.1), 0.2) },
  { soup: coral, name: "CoralTrim", material: mat("CoralFlat", mix(P.coral, P.sun, 0.15), 0.32) },
  { soup: sunny, name: "SunTrim", material: mat("SunFlat", mix(P.sun, P.coral, 0.2), 0.4, 0.6) },
  { soup: rubber, name: "Tires", material: mat("RubberFlat", mix(P.blue, P.violet, 0.4), 0.22) },
  { soup: glass, name: "Glass", material: mat("GlassFlat", mix(P.blue, P.ice, 0.4), 0.45, 0.4) },
  { soup: glow, name: "GlowStrip", material: mat("MintGlow", mix(P.mint, P.grass, 0.2), 0.95, 0.4) },
]);
