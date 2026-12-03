// Tire stack prop: a stack of four chunky flat-lying tires with raised tread blocks, alternating
// electric blue and warm cream, a thin sun line on the top sidewall; beside it three low, wide coral
// trapezoid barriers with blue or cream stripe bands in an arc on a sand patch, one small block
// knocked over, and a sun-yellow cone, all on a near-square grass base. No marks or numbers.
// Parts live in tools/models/tire-stack/. Run from repo root: node tools/models/tire-stack.mjs
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { blue, cream, coral, sunny, deep, grass, sand, mint } from "./tire-stack/shared.mjs";
import { buildBase } from "./tire-stack/base.mjs";
import { buildTires } from "./tire-stack/tires.mjs";
import { buildBarriers } from "./tire-stack/barriers.mjs";
import { buildProps } from "./tire-stack/props.mjs";

// Build order is fixed: base, tires and barriers share one seeded stream.
buildBase();
buildTires();
buildBarriers();
buildProps();

await writeGlb("public/models/tire-stack.glb", "TireStack", [
  { soup: blue, name: "BlueTires", material: material("BlueFlat", { roughness: 0.8, emissive: mix(P.blue, P.ice, 0.2), emissiveIntensity: 0.18 }) },
  { soup: cream, name: "CreamTires", material: material("CreamFlat", { roughness: 0.8, emissive: mix(P.sun, P.coral, 0.15).lerp(mix(P.white, P.sun, 0.3), 0.5), emissiveIntensity: 0.4 }) },
  { soup: coral, name: "Barriers", material: material("CoralFlat", { roughness: 0.6, emissive: mix(P.coral, P.sun, 0.15), emissiveIntensity: 0.5 }) },
  { soup: sunny, name: "SunParts", material: material("SunFlat", { roughness: 0.6, emissive: mix(P.sun, P.coral, 0.15), emissiveIntensity: 0.38 }) },
  { soup: deep, name: "Hubs", material: material("DeepFlat", { roughness: 0.8, emissive: C(P.blue), emissiveIntensity: 0.15 }) },
  { soup: sand, name: "SandPatch", material: material("SandFlat", { roughness: 0.85, emissive: mix(P.sand, P.coral, 0.55), emissiveIntensity: 0.4 }) },
  { soup: mint, name: "HubCap", material: material("MintFlat", { roughness: 0.5, emissive: C(P.mint), emissiveIntensity: 0.22 }) },
  { soup: grass, name: "Base", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.12 }) },
]);
