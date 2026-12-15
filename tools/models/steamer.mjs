// Dumpling steamer prop for the night market: three stacked faceted bamboo trays in true sand tones
// (each a clear step: dark gap band, plain wall, wide cream lip with pegs, deep mint bar handles), a
// wider mint lid with a bevelled lip, raised slats and a coral knob, a small glowing sun orb lantern on
// top, and four ice-to-off-white steam wisps rising around the knob.
// Stands on y = 0, centered on x/z. About 1.0 unit tall. Parts live in tools/models/steamer/.
// Run from repo root: node tools/models/steamer.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { sand, mint, coral, handles, lamp, steam, glow } from "./steamer/shared.mjs";
import { buildTrays } from "./steamer/trays.mjs";
import { buildLid } from "./steamer/lid.mjs";
import { buildSteam } from "./steamer/steam.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildTrays();
buildLid();
buildSteam();

await writeGlb("public/models/steamer.glb", "Steamer", [
  { soup: sand, name: "Trays", material: material("SandFlat", { roughness: 0.85, emissive: mix(P.sun, P.coral, 0.4), emissiveIntensity: 0.42 }) },
  { soup: mint, name: "Lid", material: material("MintFlat", { roughness: 0.7, emissive: mix(P.mint, P.grass, 0.3), emissiveIntensity: 0.18 }) },
  { soup: glow, name: "LidGlow", material: material("LidGlowFlat", { roughness: 0.6, emissive: mix(P.sun, P.mint, 0.2), emissiveIntensity: 0.5 }) },
  { soup: handles, name: "Handles", material: material("HandleFlat", { roughness: 0.6, emissive: mix(P.mint, P.grass, 0.4), emissiveIntensity: 0.2 }) },
  { soup: coral, name: "Knob", material: material("CoralFlat", { roughness: 0.7, emissive: mix(P.coral, P.sun, 0.35), emissiveIntensity: 0.35 }) },
  { soup: lamp, name: "SunLamp", material: material("SunGlow", { roughness: 0.3, emissive: C(P.sun), emissiveIntensity: 0.9 }) },
  { soup: steam, name: "Steam", material: material("SteamFlat", { roughness: 0.6, emissive: C(P.ice), emissiveIntensity: 0.3 }) },
]);
