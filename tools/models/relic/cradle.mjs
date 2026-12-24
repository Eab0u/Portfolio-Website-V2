// The cradle: a faceted hub with a pendant point, and three open prongs that taper as they sweep
// out around the core and lean back in, each with a faceted knuckle and a small bevelled sun-yellow cap.
import { loft, skin } from "../lib/forms.mjs";
import { V, violet, lavender, indigo, gold, shards, level, router } from "./shared.mjs";
import { shard } from "./core.mjs";
import { MID, LIFT, VIOLET_DEEP, VIOLET_LIGHT, LAVENDER, INDIGO, ROOT, GOLD, GOLD_DEEP, MINT } from "./palette.mjs";

const all = router(new Map([[MID, violet], [LIFT, violet], [MINT, shards], [VIOLET_DEEP, violet], [VIOLET_LIGHT, violet], [LAVENDER, lavender], [INDIGO, indigo], [ROOT, indigo], [GOLD, gold], [GOLD_DEEP, gold]]));

// Cross-section [sideways, outward]: flat outer ridge, sharp shoulders, narrow inner face.
const PROFILE = [[0.5, 1], [-0.5, 1], [-1, 0.2], [-0.4, -0.9], [0.4, -0.9], [1, 0.2]];
const FIN = [[0, 1], [-0.7, 0], [0, -1], [0.7, 0]];
// Faces: 0 ridge, 1 and 5 outer flanks, 2 and 4 inner flanks, 3 inside.
const paint = (k) => (k === 3 ? INDIGO : k === 2 || k === 4 ? VIOLET_DEEP : MID);
// Value steps up each prong: indigo below the collar, violet above it, a lighter top third.
const root = (k) => (k === 0 ? INDIGO : ROOT);
const rise = (k, s) => (s === 2 && k !== 3 ? (k === 0 ? LAVENDER : VIOLET_LIGHT) : paint(k));
// Prong headings: near thirds, nudged so the core stays in view from every side.
const HEADINGS = [98, 205, 350].map((d) => (d * Math.PI) / 180);

function prong(a) {
  const at = ([r, y]) => V(Math.cos(a) * r, y, Math.sin(a) * r), side = V(-Math.sin(a), 0, Math.cos(a));
  const sweep = (pts, sc, set, opts) => loft(all, pts.map(at), PROFILE, sc, set, { side, caps: true, ...opts });
  // Dark lower arm, thick at the root, then a knuckle, lighter upper blade, cap.
  sweep([[0.09, -0.462], [0.175, -0.446], [0.26, -0.372], [0.314, -0.255]], [0.046, 0.04, 0.035, 0.031], ROOT, { pick: root });
  sweep([[0.308, -0.27], [0.32, -0.246], [0.335, -0.2], [0.341, -0.176]], [0.031, 0.043, 0.042, 0.032], LIFT, { pick: (_, s) => (s === 1 ? LIFT : VIOLET_DEEP) });
  // One swept fin per knuckle: it points out and up, and breaks up the silhouette.
  loft(all, [[0.335, -0.235], [0.385, -0.2], [0.41, -0.12]].map(at), FIN, [0.04, 0.027, 0.003], LAVENDER, { side, caps: true, pick: (k) => (k === 1 || k === 2 ? LIFT : LAVENDER) });
  sweep([[0.339, -0.185], [0.356, -0.08], [0.354, 0.055], [0.33, 0.185]], [0.032, 0.031, 0.028, 0.024], MID, { pick: rise });
  // A thin mint line inlaid along the blade's outer ridge.
  loft(all, [[0.3655, -0.15], [0.3845, -0.08], [0.381, 0.03]].map(at), [[1, 1], [-1, 1], [-1, -1], [1, -1]], [0.006, 0.007, 0.005], MINT, { side, caps: true });
  sweep([[0.335, 0.165], [0.33, 0.188], [0.316, 0.222], [0.278, 0.312]], [0.026, 0.036, 0.03, 0.004], GOLD, { pick: (k, s) => (s === 0 ? GOLD_DEEP : GOLD) });
  // A sand stud on the hub's bevel, where this prong grows out of it.
  shard(at([0.122, -0.412]), 0.02, 0.022, GOLD, V(0, 1, 0), gold);
}

export function buildCradle() {
  const prof = [[0.04, -0.605], [0.09, -0.565], [0.172, -0.538], [0.182, -0.51], [0.135, -0.488], [0.15, -0.462], [0.15, -0.435], [0.122, -0.414], [0.07, -0.41]];
  const sets = [MID, GOLD_DEEP, GOLD, GOLD, INDIGO, LAVENDER, VIOLET_LIGHT, MID];
  skin(all, prof.map(([r, y]) => level(r, y, 6, 0.5)), MID, { pick: (_, s) => sets[s], caps: true });
  // Pendant: a mint drop hanging from the hub, an echo of the core.
  shard(V(0, -0.635, 0), 0.05, 0.082, MINT);
  HEADINGS.forEach(prong);
}
