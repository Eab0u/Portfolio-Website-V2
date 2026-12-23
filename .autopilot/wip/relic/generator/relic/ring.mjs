// The thin cut ring: a steeply tilted chamfered hoop slung low around the cradle, so it passes
// under the core's waist, with one clean gap on its high side. Sand caps close the cut, notches and
// collars with mint studs break it into two-tone bands, and two shards follow the arc out of one end.
import { skin } from "../lib/forms.mjs";
import { V, gold, hoop, router } from "./shared.mjs";
import { shard } from "./core.mjs";
import { PERI, DEEP, GOLD, GOLD_DEEP, MINT } from "./palette.mjs";

const R = 0.475, DROP = -0.08, LEAN = 0.54; // radius, height of the center, tilt (31 degrees)
const HIGH = (323 * Math.PI) / 180, GAP = 1.3; // heading of the high side, where the gap is centered
const TILT = V(Math.cos(HIGH + Math.PI / 2), 0, Math.sin(HIGH + Math.PI / 2));
const all = router(new Map([[PERI, hoop], [DEEP, hoop], [GOLD, gold], [GOLD_DEEP, gold]]));

const spot = (t, r = R, y = 0) => V(Math.cos(t) * r, y, Math.sin(t) * r).applyAxisAngle(TILT, LEAN).add(V(0, DROP, 0));
// Cross-section at angle t: a hexagon, `w` half thickness and `h` half height.
const slice = (t, w, h) => [[1, 0.4], [0.3, 1], [-1, 0.6], [-1, -0.6], [0.3, -1], [1, -0.4]].map(([u, v]) => spot(t, R + u * w, v * h));

const NOTCH = 0.06; // half width of a notch, in radians

const BANDS = 5;
// Slices from angle a, spanning s: BANDS bands, periwinkle and deep indigo in turn, with a shallow V notch between neighbors.
function sweep(a, s) {
  const rings = [], tags = [], band = s / BANDS;
  for (let i = 0; i < BANDS; i++) {
    const from = a + i * band + (i ? NOTCH : 0), to = a + (i + 1) * band - (i < BANDS - 1 ? NOTCH : 0);
    for (const f of [0, 0.2, 0.4, 0.6, 0.8, 1]) { rings.push(slice(from + (to - from) * f, 0.0105, 0.016)); tags.push(f === 1 ? "cut" : i % 2 ? "dark" : "mid"); }
    if (i < BANDS - 1) { rings.push(slice(to + NOTCH, 0.006, 0.0095)); tags.push("cut"); }
  }
  return { rings, tags };
}

export function buildRing() {
  const start = HIGH + GAP / 2, span = Math.PI * 2 - GAP, { rings, tags } = sweep(start, span);
  const arc = (steps, set, opts) => skin(all, steps.map(([t, w, h]) => slice(t, w, h)), set, { caps: true, ...opts });
  skin(all, rings, PERI, { caps: true, pick: (k, s) => (tags[s] === "mid" ? PERI : DEEP) });
  // Bevelled sand caps on the two cut ends, and three collars with mint studs.
  for (const s of [0, 1]) {
    const e = start + s * span, d = s ? 1 : -1;
    arc([[e - d * 0.08, 0.013, 0.019], [e - d * 0.06, 0.018, 0.026], [e, 0.018, 0.026], [e + d * 0.03, 0.009, 0.013]], GOLD, { pick: (_, i) => (i === 0 ? GOLD_DEEP : GOLD) });
  }
  for (const f of [1.5, 2.5, 3.5]) {
    const t = start + (span * f) / BANDS;
    arc([[t - 0.05, 0.017, 0.025], [t + 0.05, 0.017, 0.025]], PERI);
    shard(spot(t, R + 0.015), 0.015, 0.03, MINT);
  }
  // Two shrinking shards that follow the hoop's own arc out of one cut end.
  [[0.15, 0.023, 0.042], [0.31, 0.016, 0.029]].forEach(([f, r, h]) => {
    const t = start - f;
    shard(spot(t), r, h, MINT, V().subVectors(spot(t + 0.01), spot(t - 0.01)).normalize());
  });
}
