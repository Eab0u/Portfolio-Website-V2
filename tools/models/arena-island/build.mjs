// Builds one variant of the arena island and writes its GLB. Each color family sits in its own mesh
// with a soft same-hue emissive, so the scene's cool fill light cannot dull it (tools/models/README.md).
import { P, C, mix } from "./palette.mjs";
import { material, writeGlb } from "../lib/export.mjs";
import { S, reset, resetJitter } from "./shared.mjs";
import { buildTop } from "./top.mjs";
import { buildLip } from "./lip.mjs";
import { buildUnderside } from "./underside.mjs";
import { buildSpikes, buildDrips } from "./hanging.mjs";
import { buildCrystals } from "./crystals.mjs";
import { buildGroves } from "./props.mjs";
import { buildFlora } from "./flora.mjs";

export async function buildArena(name) {
  const v = reset(name);
  resetJitter();
  // Build order is fixed: every part draws from one seeded random stream.
  const edge = buildTop();
  const { drip, H } = buildLip(edge);
  buildUnderside(drip);
  buildSpikes(); buildDrips();
  buildCrystals(H);
  buildGroves(); buildFlora();
  const glow = (name2, color, i, extra = {}) => material(name2, { emissive: C(color), emissiveIntensity: i, ...extra });
  return writeGlb(`public/models/${v.file}.glb`, "ArenaIsland", [
    { soup: S.top, name: "Top", material: glow("TopFlat", v.top, 0.0, { roughness: 0.9 }) },
    { soup: S.rim, name: "Lip", material: glow("LipFlat", v.lipGlow, 0.32) },
    { soup: S.earth, name: "CoralStrata", material: glow("EarthFlat", P.coral, 0.4) },
    { soup: S.ice, name: "IceBand", material: glow("IceFlat", P.mint, 0.3) },
    { soup: S.rock, name: "VioletRock", material: glow("RockFlat", P.violet, 0.4) },
    { soup: S.flora, name: "Flora", material: glow("FloraFlat", mix(P.white, P.sun, 0.3), 0.07) },
    { soup: S.glow, name: "Crystals", material: glow("CrystalGlow", P.mint, 0.4, { roughness: 0.4 }) },
    { soup: S.studs, name: "RimStuds", material: glow("StudGlow", v.stud[0], 0.55, { roughness: 0.4 }) },
    { soup: S.lamp, name: "CapLights", material: glow("CapGlow", P.sun, 1.2) },
  ], { compact: true });
}
