// Racing island: a flat-topped floating ice island with an oval race track baked into the top. A wide
// deep blue banked track with red and white kerbs, a dashed center line and a checkered start line,
// a mint infield, a snow apron, then the hub island's family underside (ice cliff, stone lip, violet
// strata, coral tip). Tall pieces (grandstand, control tower, start gantry, light poles) break the
// silhouette so the track reads from a low camera. Top surface at y = 0, centered on x/z.
// Parts live in tools/models/racing-island/. Original, generic art: no real circuit, marks or liveries.
// Run from repo root: node tools/models/racing-island.mjs -> public/models/racing-island.glb (uncompressed).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { main, paint, lamp, glow, flagsWarm, cream, mint, ember, wall, wallWarm, strata, stone, accent, stand } from "./racing-island/shared.mjs";
import { buildTop } from "./racing-island/top.mjs";
import { buildUnderside, buildIcicles, buildSpikes } from "./racing-island/underside.mjs";
import { buildGrandstand, buildPits, buildGantry } from "./racing-island/buildings.mjs";
import { buildPoles, buildTyres, buildDecor } from "./racing-island/props.mjs";

// Build order is fixed: every part draws from one seeded random stream.
const rings = buildUnderside(buildTop());
buildIcicles(); buildSpikes();
buildGrandstand(); buildPits(); buildGantry();
buildPoles(); buildTyres(); buildDecor(rings);

await writeGlb("public/models/racing-island.glb", "RacingIsland", [
  { soup: main, name: "RacingIslandBody", material: material("RacingIslandFlat") },
  { soup: paint, name: "TrackPaint", material: material("PaintFlat", { roughness: 0.6, emissive: C(P.white), emissiveIntensity: 0.45 }) },
  { soup: wall, name: "IceWall", material: material("IceWallFlat", { emissive: mix(P.ice, P.blue, 0.15), emissiveIntensity: 0.38 }) },
  { soup: wallWarm, name: "IceWallSunlit", material: material("IceWallWarm", { emissive: mix(P.sand, P.coral, 0.2), emissiveIntensity: 0.36 }) },
  { soup: flagsWarm, name: "FlagsWarm", material: material("FlagWarm", { emissive: mix(P.coral, P.sun, 0.4), emissiveIntensity: 0.45 }) },
  { soup: cream, name: "OffWhite", material: material("CreamFlat", { emissive: mix(P.white, P.sun, 0.12), emissiveIntensity: 0.5 }) },
  { soup: mint, name: "MintPosts", material: material("MintFlat", { emissive: C(P.mint), emissiveIntensity: 0.4 }) },
  { soup: strata, name: "VioletStrata", material: material("StrataFlat", { emissive: C(P.violet), emissiveIntensity: 0.3 }) },
  { soup: stone, name: "SandBand", material: material("SandFlat", { emissive: mix(P.sand, P.coral, 0.55), emissiveIntensity: 0.46 }) },
  { soup: accent, name: "GarnetTrim", material: material("GarnetFlat", { emissive: C(P.garnet), emissiveIntensity: 0.55 }) },
  { soup: stand, name: "Grandstand", material: material("StandFlat", { emissive: mix(P.sand, P.coral, 0.35), emissiveIntensity: 0.45 }) },
  { soup: ember, name: "CoralSpikes", material: material("CoralFlat", { emissive: C(P.coral), emissiveIntensity: 0.28 }) },
  { soup: glow, name: "IceGlow", material: material("IceGlow", { roughness: 0.4, emissive: C(P.ice), emissiveIntensity: 0.35 }) },
  { soup: lamp, name: "Lamps", material: material("LampGlow", { emissive: C(P.sun), emissiveIntensity: 1.2 }) },
]);
