// Hub mailbox prop (opens "Contact"): a chunky round-top electric blue mailbox on a post: a mint barrel hood with sun ribs, a coral bird on the ridge, an ice-blue door with sun knob and
// hinges, deep blue bands with rivets, coral, ice and white envelopes with glowing seals poking out of the slot, a
// big raised garnet flag on a bracket off the right wall, and a grass mound with flowers and pebbles at the foot.
// Stands on y = 0, front (door) faces +z. About 1.85 units tall. Parts live in tools/models/hub-mailbox/.
// Named node `flag` (pivot at the base of the arm, raised along +y): rotate it about x to lower the flag.
// Run from repo root: node tools/models/hub-mailbox.mjs (GLB is uncompressed, no Draco here).
import { P, C, mix } from "./lib/palette.mjs";
import { material, writeGlb } from "./lib/export.mjs";
import { wood, blue, roof, cream, sunny, flag, flagPin, bird, glow, grass, shaft, ice, garnet, FLAG_PIVOT, LIFT } from "./hub-mailbox/shared.mjs";
import { buildPost } from "./hub-mailbox/post.mjs";
import { buildBody } from "./hub-mailbox/body.mjs";
import { buildRoof } from "./hub-mailbox/roof.mjs";
import { buildMail } from "./hub-mailbox/mail.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildPost();
const lifted = [blue, roof, cream, sunny, bird, glow, ice, wood];
const marks = lifted.map((s) => s.pos.length);
buildBody();
buildRoof();
buildMail();
// Lift the box, roof, mail and flag bracket (everything built after the post) by LIFT.
lifted.forEach((s, k) => { for (let i = marks[k] + 1; i < s.pos.length; i += 3) s.pos[i] += LIFT; });

const node = { name: "flag", pivot: FLAG_PIVOT };
await writeGlb("public/models/hub-mailbox.glb", "HubMailbox", [
  { soup: grass, name: "Grass", material: material("GrassFlat", { roughness: 0.85, emissive: C(P.grass), emissiveIntensity: 0.1 }) },
  { soup: wood, name: "Post", material: material("WoodFlat", { roughness: 0.8, emissive: C(P.coral), emissiveIntensity: 0.15 }) },
  { soup: shaft, name: "Shaft", material: material("ShaftFlat", { roughness: 0.8, emissive: mix(P.sand, P.coral, 0.3), emissiveIntensity: 0.3 }) },
  { soup: blue, name: "Box", material: material("BlueFlat", { roughness: 0.6, emissive: C(P.blue), emissiveIntensity: 0.22 }) },
  { soup: roof, name: "Roof", material: material("MintFlat", { roughness: 0.7, emissive: C(P.mint), emissiveIntensity: 0.25 }) },
  { soup: cream, name: "Cream", material: material("CreamFlat", { roughness: 0.75, emissive: mix(P.white, P.sun, 0.2).lerp(C(P.coral), 0.1), emissiveIntensity: 0.4 }) },
  { soup: sunny, name: "Sun", material: material("SunFlat", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.35 }) },
  { soup: bird, name: "Coral", material: material("CoralFlat", { roughness: 0.7, emissive: C(P.coral), emissiveIntensity: 0.25 }) },
  { soup: ice, name: "Ice", material: material("IceFlat", { roughness: 0.7, emissive: C(P.ice), emissiveIntensity: 0.3 }) },
  { soup: garnet, name: "Bands", material: material("BandFlat", { roughness: 0.6, emissive: mix(P.garnet, P.coral, 0.3), emissiveIntensity: 0.35 }) },
  { soup: glow, name: "Seals", material: material("SealGlow", { roughness: 0.4, emissive: C(P.sun), emissiveIntensity: 1.3 }) },
  { soup: flag, name: "FlagPlate", node, material: material("GarnetFlat", { roughness: 0.6, emissive: mix(P.garnet, P.coral, 0.3), emissiveIntensity: 0.35 }) },
  { soup: flagPin, name: "FlagCap", node, material: material("FlagCapGlow", { roughness: 0.5, emissive: C(P.sun), emissiveIntensity: 0.9 }) },
]);
