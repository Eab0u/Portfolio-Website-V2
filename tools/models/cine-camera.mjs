// Cine camera prop: a generic film camera on a tripod. A chamfered violet body on a night mount plate,
// night side doors with sun rivets, a sun crank and a night viewfinder; a night lens barrel with a ridged
// violet focus ring, a short blue hood, big ice glass and a glowing sun glint; a coral record lamp; two
// pale violet reels (one coral-rimmed) with six night holes and sun hubs; three splayed violet and night legs with sun clamp collars.
// Stands on y = 0, centered on x/z, lens faces +z. About 1.5 units tall. Parts live in tools/models/cine-camera/.
// Run from repo root: node tools/models/cine-camera.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { violet, night, sunny, glass, glint, blue, coral } from "./cine-camera/shared.mjs";
import { buildBody } from "./cine-camera/body.mjs";
import { buildLens } from "./cine-camera/lens.mjs";
import { buildReels } from "./cine-camera/reels.mjs";
import { buildTripod } from "./cine-camera/tripod.mjs";

buildTripod();
buildBody();
buildLens();
buildReels();

await writeGlb("public/models/cine-camera.glb", "CineCamera", [
  { soup: violet, name: "Body", material: material("VioletFlat", { roughness: 0.6, emissive: mix(P.violet, P.coral, 0.15), emissiveIntensity: 0.28 }) },
  { soup: night, name: "Night", material: material("NightFlat", { roughness: 0.7, emissive: mix(P.blue, P.violet, 0.4), emissiveIntensity: 0.18 }) },
  { soup: sunny, name: "Trim", material: material("SunFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.3 }) },
  { soup: blue, name: "Hood", material: material("BlueFlat", { roughness: 0.6, emissive: C(P.blue), emissiveIntensity: 0.22 }) },
  { soup: coral, name: "Coral", material: material("CoralFlat", { roughness: 0.6, emissive: C(P.coral), emissiveIntensity: 0.3 }) },
  { soup: glass, name: "Glass", material: material("GlassFlat", { roughness: 0.25, emissive: mix(P.ice, P.mint, 0.3), emissiveIntensity: 0.4 }) },
  { soup: glint, name: "Glint", material: material("GlintGlow", { roughness: 0.3, emissive: C(P.sun), emissiveIntensity: 1.2 }) },
]);
