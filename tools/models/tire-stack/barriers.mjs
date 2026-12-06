// Four deliberate trapezoid barrier blocks: low and wide, a flat base, sides that taper to a
// narrower chamfered top, and one bold stripe band wrapped around each block (blue or cream).
// They stand upright in a straight, slightly staggered row, on a dark violet base skirt, with two
// small sun reflector squares on each long side's top chamfer. No marks.
import * as THREE from "three";
import { CORAL, CORAL_ALT, CORAL_LOW, BLUE, STRIPE, SUN, SKIRT } from "./palette.mjs";
import { coral, stripe, blue, reflect, violet, band, fan, extrude, V, BLOCKS } from "./shared.mjs";

const L = 0.44, D = 0.42, LT = 0.36, DT = 0.22;
// Chamfered rectangle ring (half length hl, half depth hd, chamfer c) at local height y.
const rect = (hl, hd, y, c = 0.03) => [[hl, hd - c], [hl - c, hd], [-hl + c, hd], [-hl, hd - c], [-hl, -hd + c],
  [-hl + c, -hd], [hl - c, -hd], [hl, -hd + c]].map(([x, z]) => V(x, y, z));
// Size at height t (0 bottom, 1 top) of the tapered body.
const at = (H, t, y = t * H, g = 0) => rect(L / 2 + (LT - L) * t / 2 + g, D / 2 + (DT - D) * t / 2 + g, y);

function block({ x, z, yaw, H, stripe, floor }) {
  const s0 = 0.34, s1 = 0.58, cr = 0.04;
  const sk = 0.035 / H, o = 0.012; // skirt height and outset
  const rings = [at(H, 0.2), at(H, s0), at(H, s1), at(H, 1 - cr / H), rect(LT / 2 - 0.03, DT / 2 - 0.03, H, 0.015)];
  const skirt = [rect(L / 2 + o, D / 2 + o, 0), rect(L / 2 + (LT - L) * sk / 2 + o, D / 2 + (DT - D) * sk / 2 + o, sk * H), at(H, sk)];
  // Reflector squares: local centre and outward normal on the long sides' top chamfer.
  const refl = [-1, 1].flatMap((sz) => [-0.08, 0.08].map((rx) => [V(rx, H - 0.02, sz * (DT / 2 - 0.015)), V(0, 0.6, 0.8 * sz)]));
  const center = V(0, H / 2, 0);
  const q = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), yaw);
  const plinth = at(H, 0.2, 0.2 * H, 0.012);
  const all = rings.flat().concat(plinth, skirt.flat(), refl.map(([c]) => c), [center]);
  for (const [, n] of refl) n.applyQuaternion(q);
  for (const p of all) p.applyQuaternion(q);
  const lift = floor - Math.min(...skirt[0].map((p) => p.y));
  for (const p of all) p.add(V(x, lift, z));
  const out = (p) => V().subVectors(p, center);
  const st = stripe === "blue" ? [blue, BLUE] : [stripeSoup, STRIPE];
  band(violet, skirt[0], skirt[1], SKIRT, out);
  band(violet, skirt[1], skirt[2], SKIRT, (p) => out(p).add(V(0, 1, 0)));
  // Darker plinth step, standing 0.012 proud, with a lit ledge on top.
  band(coral, skirt[2], plinth, CORAL_LOW, out);
  band(coral, plinth, rings[0], CORAL_ALT, (p) => out(p).add(V(0, 1.5, 0)));
  band(coral, rings[0], rings[1], CORAL, out);
  const side = V(1, 0, 0).applyQuaternion(q);
  for (const [c, n] of refl) extrude(reflect, c.clone().addScaledVector(n, -0.004), c.clone().addScaledVector(n, 0.01), [[0.024, 0.018], [-0.024, 0.018], [-0.024, -0.018], [0.024, -0.018]], SUN, { side, caps: "b" });
  band(st[0], rings[1], rings[2], st[1], out);
  band(coral, rings[2], rings[3], CORAL, out);
  band(coral, rings[3], rings[4], CORAL_ALT, out);
  const top = rings[4].reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(8);
  fan(coral, rings[4], top, CORAL_ALT, out);
  const bot = skirt[0].reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(8);
  fan(violet, skirt[0], bot, SKIRT, out);
}

const stripeSoup = stripe;
export function buildBarriers() { for (const b of BLOCKS) block(b); }
