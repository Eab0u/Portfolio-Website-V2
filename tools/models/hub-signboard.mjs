// Hub signboard prop (opens "About"): an arched honey-wood signboard on two carved posts. The board is
// painted coral with a cream border line, a sun-yellow stripe, a raised medallion with a coral bust and
// folk flowers; a sunburst crest, corbels, sun finials and nail heads are the carvings. A small glowing
// lantern hangs from an iron bracket on the right post; grass mounds, tufts, flowers and pebbles at the feet.
// Stands on y = 0, centered on x, front faces +z. About 2.3 units tall. Parts live in tools/models/hub-signboard/.
// Run from repo root: node tools/models/hub-signboard.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { wood, paint, cream, sunny, iron, glow, grass, mint, backCream, shaft } from "./hub-signboard/shared.mjs";
import { buildBase } from "./hub-signboard/base.mjs";
import { buildPosts } from "./hub-signboard/posts.mjs";
import { buildBoard } from "./hub-signboard/board.mjs";
import { buildPaint } from "./hub-signboard/paint.mjs";
import { buildOrnaments } from "./hub-signboard/ornaments.mjs";
import { buildLantern } from "./hub-signboard/lantern.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildBase();
buildPosts();
buildBoard();
buildPaint();
buildOrnaments();
buildLantern();

await writeGlb("public/models/hub-signboard.glb", "HubSignboard", [
  { soup: grass, name: "Grass", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.1 }) },
  { soup: wood, name: "Wood", material: material("WoodFlat", { roughness: 0.8, emissive: C(P.coral), emissiveIntensity: 0.13 }) },
  { soup: paint, name: "Paint", material: material("PaintFlat", { roughness: 0.7, emissive: C(P.coral), emissiveIntensity: 0.38 }) },
  { soup: cream, name: "Cream", material: material("CreamFlat", { roughness: 0.75, emissive: mix(P.white, P.sun, 0.2).lerp(C(P.coral), 0.1), emissiveIntensity: 0.4 }) },
  { soup: sunny, name: "Sun", material: material("SunFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.35 }) },
  { soup: iron, name: "Iron", material: material("IronFlat", { roughness: 0.55, emissive: C(P.violet), emissiveIntensity: 0.18 }) },
  { soup: backCream, name: "BackCream", material: material("BackCreamFlat", { roughness: 0.75, emissive: mix(P.sun, P.coral, 0.35), emissiveIntensity: 0.5 }) },
  { soup: shaft, name: "Shafts", material: material("ShaftFlat", { roughness: 0.8, emissive: mix(P.sand, P.coral, 0.3), emissiveIntensity: 0.3 }) },
  { soup: mint, name: "Mint", material: material("MintFlat", { roughness: 0.7, emissive: C(P.mint), emissiveIntensity: 0.3 }) },
  { soup: glow, name: "LanternGlow", material: material("GlowFlat", { roughness: 0.3, emissive: C(P.sun), emissiveIntensity: 1.6 }) },
]);
