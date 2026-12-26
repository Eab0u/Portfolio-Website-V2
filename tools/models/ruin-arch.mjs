// Floating ruin arch: one broken stone arch in violet, lavender and sand-rose with the keystone missing,
// two cracked pillars with thin mint glow seams, small drifting chunks, and a paved floating footing with
// the fallen keystone on it, cut to a shard below. Tip on y = 0, centered on x/z, about 1.1 units wide.
// Parts live in tools/models/ruin-arch/.
// Run from repo root: node tools/models/ruin-arch.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { violet, lavender, rose, seam, deep, ice } from "./ruin-arch/shared.mjs";
import { DEPTH, buildRock, buildPaving, buildRubble, buildWear } from "./ruin-arch/base.mjs";
import { buildPillars } from "./ruin-arch/pillars.mjs";
import { buildArch, buildChunks } from "./ruin-arch/arch.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildRock();
buildPaving();
buildPillars();
buildArch();
buildRubble();
buildChunks();
buildWear();
// Stand the shard tip on y = 0 (the paved deck ends up at about y = 0.46).
for (const s of [violet, lavender, rose, seam, deep, ice]) for (let i = 1; i < s.pos.length; i += 3) s.pos[i] += DEPTH;

const stone = (name, emissive, emissiveIntensity) => material(name, { roughness: 0.85, emissive, emissiveIntensity });
await writeGlb("public/models/ruin-arch.glb", "RuinArch", [
  { soup: violet, name: "VioletStone", material: stone("VioletFlat", mix(P.violet, P.coral, 0.15), 0.28) },
  { soup: deep, name: "DarkStone", material: stone("IndigoFlat", C(P.violet), 0.07) },
  { soup: lavender, name: "LavenderStone", material: stone("LavenderFlat", mix(P.violet, P.coral, 0.2), 0.3) },
  { soup: rose, name: "RoseStone", material: stone("RoseFlat", mix(P.coral, P.violet, 0.14), 0.3) },
  { soup: ice, name: "CoolChunks", material: stone("IceFlat", mix(P.ice, P.blue, 0.3), 0.38) },
  { soup: seam, name: "GlowSeams", material: material("SeamGlow", { roughness: 0.5, emissive: C(P.mint), emissiveIntensity: 0.6 }) },
]);
