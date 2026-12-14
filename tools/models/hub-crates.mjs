// Hub crates prop (opens "Projects"): a cluster of painted crates (coral, electric blue, sun) with deeper
// frame battens, plank seams, braces, contrast straps and cream stencil stamps, a violet barrel with sun
// hoops, a little garnet-and-mint pennant on top, on the ground with grass tufts; in front a glowing hexagonal mint and sun
// pressure pad in a violet stone ring. The glowing plate is its own mesh named `pad` (origin at its center);
// its hot sun hexagon is a child mesh `padCore` with a sun glow.
// Stands on y = 0, front (pad side) faces +z. Footprint about 2.6 x 2.6. Parts live in tools/models/hub-crates/.
// Run from repo root: node tools/models/hub-crates.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { coral, blue, sunny, mint, cream, stone, pad, padCore, grass, V, PAD } from "./hub-crates/shared.mjs";
import { CORAL, CORAL_DEEP, BLUE, BLUE_DEEP, SUN, SUN_DEEP, ICE } from "./hub-crates/palette.mjs";
import { crate } from "./hub-crates/crate.mjs";
import { barrel, pennant, ground } from "./hub-crates/props.mjs";
import { buildPad } from "./hub-crates/pad.mjs";

// Build order is fixed: every part draws from one seeded random stream.
ground();
crate(V(-0.42, 0, -0.55), 0.78, 0.14, { soup: coral, body: CORAL, deep: CORAL_DEEP, strap: [blue, BLUE_DEEP], stamp: "star", cap: [sunny, SUN] });
crate(V(0.4, 0, -0.75), 0.64, -0.22, { soup: blue, body: BLUE, deep: BLUE_DEEP, strap: [sunny, SUN], stamp: "ring", cap: [sunny, SUN] });
crate(V(-0.36, 0.78, -0.6), 0.54, 0.42, { soup: sunny, body: SUN, deep: SUN_DEEP, strap: [coral, CORAL], stamp: "diamond", cap: [coral, CORAL_DEEP] });
crate(V(0.42, 0.64, -0.78), 0.4, -0.05, { soup: blue, body: ICE, deep: BLUE, strap: [blue, BLUE_DEEP], stamp: "star", cap: [sunny, SUN] });
barrel(0.72, -0.05, 0.62, 0.24);
pennant(V(-0.3, 1.32, -0.62), 0.62);
buildPad();

await writeGlb("public/models/hub-crates.glb", "HubCrates", [
  { soup: grass, name: "Grass", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.1 }) },
  { soup: coral, name: "CoralCrate", material: material("CoralFlat", { roughness: 0.7, emissive: mix(P.coral, P.sun, 0.2), emissiveIntensity: 0.36 }) },
  { soup: blue, name: "BlueCrate", material: material("BlueFlat", { roughness: 0.65, emissive: C(P.blue), emissiveIntensity: 0.22 }) },
  { soup: sunny, name: "SunCrate", material: material("SunFlat", { roughness: 0.6, emissive: mix(P.sun, P.coral, 0.3), emissiveIntensity: 0.32 }) },
  { soup: mint, name: "MintBarrel", material: material("MintFlat", { roughness: 0.7, emissive: C(P.mint), emissiveIntensity: 0.25 }) },
  { soup: cream, name: "Stamps", material: material("CreamFlat", { roughness: 0.75, emissive: mix(P.white, P.sun, 0.2).lerp(C(P.coral), 0.1), emissiveIntensity: 0.4 }) },
  { soup: stone, name: "PadRing", material: material("StoneFlat", { roughness: 0.75, emissive: mix(P.violet, P.coral, 0.15), emissiveIntensity: 0.28 }) },
  { soup: pad, name: "pad", at: [PAD.x, 0, PAD.z], material: material("PadGlow", { roughness: 0.4, emissive: C(P.mint), emissiveIntensity: 0.65 }) },
  { soup: padCore, name: "padCore", parent: "pad", material: material("PadCoreGlow", { roughness: 0.4, emissive: C("#ffb000"), emissiveIntensity: 1.5 }) },
]);
