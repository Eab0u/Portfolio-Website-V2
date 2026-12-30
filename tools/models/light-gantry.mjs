// Start light gantry prop: ONE arch over the track. Two pylons stack a dark and a light violet tier and
// carry a faceted arch with violet top, mid violet sides and dark underside; a deep violet light bar hangs
// below the crown on a small truss and holds five round lamps in a row (pale mint-cream housings with
// visor hoods, glowing coral lenses). Sun collars and bolts, a switch box and a crown cap are the small
// touches. No text, numbers or marks.
// Stands on y = 0, spans x, lamps face +z, about 3 wide. Parts live in tools/models/light-gantry/.
// Each lens is its own mesh with its own material and its origin at the lamp center: Lamp0 (left, -x) to
// Lamp4 (right, +x), so code can flash them one by one through material.emissiveIntensity.
// Run from repo root: node tools/models/light-gantry.mjs (GLB is uncompressed, no Draco here).
import { P, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { violet, deep, pale, sunny, pip, lenses, LAMPS } from "./light-gantry/shared.mjs";
import { buildBases } from "./light-gantry/base.mjs";
import { buildArch } from "./light-gantry/arch.mjs";
import { buildBar } from "./light-gantry/bar.mjs";
import { buildLamps } from "./light-gantry/lamps.mjs";
import { buildDetails } from "./light-gantry/details.mjs";

buildBases();
buildArch();
buildBar();
buildLamps();
buildDetails();

const mat = (name, emissive, emissiveIntensity, roughness = 0.7) => material(name, { roughness, emissive, emissiveIntensity });
await writeGlb("public/models/light-gantry.glb", "LightGantry", [
  { soup: violet, name: "VioletArch", material: mat("VioletFlat", mix(P.violet, P.coral, 0.06), 0.24) },
  { soup: deep, name: "DeepFrame", material: mat("DeepFlat", mix(P.violet, P.coral, 0.1), 0.16) },
  { soup: pale, name: "Housings", material: mat("PaleFlat", mix(P.white, P.mint, 0.5), 0.3) },
  { soup: sunny, name: "SunTrim", material: mat("SunFlat", mix(P.sun, P.coral, 0.2), 0.4, 0.6) },
  { soup: pip, name: "CrownPip", material: mat("CoralFlat", mix(P.coral, P.sun, 0.15), 0.32) },
  ...lenses.map((soup, i) => ({ soup, name: `Lamp${i}`, at: LAMPS[i], material: mat(`LampGlow${i}`, mix(P.coral, P.sun, 0.06), 0.8, 0.4) })),
]);
