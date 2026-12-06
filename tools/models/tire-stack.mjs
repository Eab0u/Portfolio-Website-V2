// Tire stack prop: a stack of four chunky flat-lying tires with aligned tread blocks, alternating
// electric blue and offWhite cream, a thin sun line on the top sidewall; beside it a straight,
// slightly staggered row of three coral trapezoid barriers with blue or cream stripe bands and a
// sun-yellow cone at the row's end, all on a near-square grass base. No marks or numbers.
// Parts live in tools/models/tire-stack/. Run from repo root: node tools/models/tire-stack.mjs
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { blue, cream, coral, sunny, deep, grass, sand, reflect, violet, mint, stripe } from "./tire-stack/shared.mjs";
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
  { soup: stripe, name: "BarrierStripes", material: material("StripeFlat", { roughness: 0.8, emissive: mix(P.sand, P.coral, 0.4), emissiveIntensity: 0.5 }) },
  { soup: coral, name: "Barriers", material: material("CoralFlat", { roughness: 0.6, emissive: mix(P.coral, P.sun, 0.15), emissiveIntensity: 0.5 }) },
  { soup: sunny, name: "SunParts", material: material("SunFlat", { roughness: 0.6, emissive: mix(P.sun, P.coral, 0.15), emissiveIntensity: 0.38 }) },
  { soup: deep, name: "Hubs", material: material("DeepFlat", { roughness: 0.8, emissive: C(P.blue), emissiveIntensity: 0.15 }) },
  { soup: sand, name: "Pebbles", material: material("SandFlat", { roughness: 0.85, emissive: mix(P.sand, P.coral, 0.55), emissiveIntensity: 0.4 }) },
  // Reflectors carry their own sun emissive so they stay bright yellow on shaded faces.
  { soup: reflect, name: "Reflectors", material: material("ReflectorFlat", { roughness: 0.4, emissive: C(P.sun), emissiveIntensity: 0.7 }) },
  { soup: violet, name: "BarrierSkirts", material: material("VioletFlat", { roughness: 0.7, emissive: mix(P.violet, P.coral, 0.2), emissiveIntensity: 0.12 }) },
  { soup: mint, name: "HubCap", material: material("MintFlat", { roughness: 0.5, emissive: C(P.mint), emissiveIntensity: 0.6 }) },
  { soup: grass, name: "Base", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.12 }) },
]);
