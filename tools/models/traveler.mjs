// Traveler: the player avatar. A small, warm low-poly adventurer in an electric blue A-line coat with a sun
// hem, a coral knit hood with a cream fleece rim and a sun pompom, a mint scarf with one tail flying back,
// mint mittens, garnet boots, and a coral pack with a violet bedroll and a glowing sun lantern.
// About 1.0 tall, feet on y = 0, faces +z; its own left is +x. Parts live in tools/models/traveler/.
// Rig nodes (pivot at each joint, so code can animate them): legL, legR, torso > head, armL, armR, pack, scarf.
// Run from repo root: node tools/models/traveler.mjs (GLB is uncompressed, no Draco here).
import { writeRig } from "./lib/export.mjs";
import { parts } from "./lib/rig.mjs";
import { S, J } from "./traveler/shared.mjs";
import { MATS } from "./traveler/palette.mjs";
import { buildHead } from "./traveler/head.mjs";
import { buildTorso } from "./traveler/torso.mjs";
import { buildLimbs } from "./traveler/limbs.mjs";
import { buildPack } from "./traveler/pack.mjs";
import { buildScarf } from "./traveler/scarf.mjs";

// Build order is fixed: every part draws from one seeded random stream.
buildTorso();
buildHead();
buildLimbs();
buildPack();
buildScarf();

const PIVOT = { torso: J.hip, head: J.neck, scarf: J.knot };
const node = (name, children) => ({ name, at: PIVOT[name] ?? J[name], parts: parts(name, S[name], MATS), children });
await writeRig("public/models/traveler.glb", "Traveler", [
  node("legL"), node("legR"),
  node("torso", ["head", "armL", "armR", "pack", "scarf"].map((n) => node(n))),
]);
