// Hub lamp prop (opens "Help"): a tall violet lamp post on a two-tier sand plinth with a coral and mint
// tile band. Sun collars ring the post, a mint vine with leaves and coral blooms spirals up it, and a
// glowing sun-yellow crystal sits in a violet cage with a domed cap and sun finial. Fireflies drift around.
// Stands on y = 0, centered on x/z, front faces +z. About 2.6 units tall. Parts live in tools/models/hub-lamp/.
// Run from repo root: node tools/models/hub-lamp.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { violet, sunny, crystal, flies, sand, tiles, vine, cream } from "./hub-lamp/shared.mjs";
import { buildBase } from "./hub-lamp/base.mjs";
import { buildColumn } from "./hub-lamp/column.mjs";
import { buildLantern } from "./hub-lamp/lantern.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildBase();
buildColumn();
buildLantern();

await writeGlb("public/models/hub-lamp.glb", "HubLamp", [
  { soup: sand, name: "Plinth", material: material("SandFlat", { roughness: 0.85, emissive: mix(P.coral, P.sun, 0.4), emissiveIntensity: 0.22 }) },
  { soup: tiles, name: "Tiles", material: material("TileFlat", { roughness: 0.7, emissive: C(P.coral), emissiveIntensity: 0.2 }) },
  { soup: violet, name: "Post", material: material("VioletFlat", { roughness: 0.6, emissive: mix(P.violet, P.coral, 0.15), emissiveIntensity: 0.28 }) },
  { soup: vine, name: "Vine", material: material("VineFlat", { roughness: 0.8, emissive: C(P.mint), emissiveIntensity: 0.15 }) },
  { soup: cream, name: "Petals", material: material("PetalFlat", { roughness: 0.75, emissive: mix(P.white, P.sun, 0.2), emissiveIntensity: 0.35 }) },
  { soup: sunny, name: "Sun", material: material("SunFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.4 }) },
  { soup: crystal, name: "Crystal", material: material("CrystalGlow", { roughness: 0.3, emissive: mix(P.sun, P.coral, 0.15), emissiveIntensity: 0.3 }) },
  { soup: flies, name: "Fireflies", material: material("FireflyGlow", { roughness: 0.3, emissive: C(P.sun), emissiveIntensity: 1.2 }) },
]);
