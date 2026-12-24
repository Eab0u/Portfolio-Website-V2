// Relic: one glowing artifact. A faceted mint and ice octahedron core floats in a violet cradle of
// three open prongs with sun-yellow caps and small fins, inside a thin tilted ring with one clean cut.
// Origin at the core's center (it floats and spins around y), about 1 unit tall.
// Parts live in tools/models/relic/.
// Run from repo root: node tools/models/relic.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { core, frost, heart, spark, violet, lavender, indigo, hoop, gold, shards } from "./relic/shared.mjs";
import { buildCore } from "./relic/core.mjs";
import { buildCradle } from "./relic/cradle.mjs";
import { buildRing } from "./relic/ring.mjs";

buildCore();
buildCradle();
buildRing();

const mat = (name, emissive, emissiveIntensity, roughness = 0.6) => material(name, { roughness, emissive, emissiveIntensity });
await writeGlb("public/models/relic.glb", "Relic", [
  { soup: core, name: "GlowCore", material: mat("CoreGlow", C(P.mint), 0.42, 0.45) },
  { soup: frost, name: "GlowFrost", material: mat("FrostGlow", mix(P.blue, P.ice, 0.42), 0.75, 0.45) },
  { soup: heart, name: "GlowTables", material: mat("HeartGlow", mix(P.mint, P.grass, 0.5), 0.9, 0.45) },
  { soup: spark, name: "HotCenters", material: mat("SparkGlow", mix(P.white, P.mint, 0.5), 0.88, 0.45) },
  { soup: violet, name: "VioletCradle", material: mat("VioletFlat", mix(P.violet, P.coral, 0.15), 0.28) },
  { soup: lavender, name: "LavenderTrim", material: mat("LavenderFlat", mix(P.violet, P.coral, 0.12), 0.4) },
  { soup: indigo, name: "IndigoInner", material: mat("IndigoFlat", C(P.violet), 0.12) },
  { soup: hoop, name: "CutRing", material: mat("RingFlat", mix(P.violet, P.blue, 0.2), 0.45) },
  { soup: gold, name: "SunCaps", material: mat("SunFlat", mix(P.sun, P.coral, 0.45), 0.55) },
  { soup: shards, name: "Shards", material: mat("ShardGlow", C(P.mint), 0.5) },
]);
