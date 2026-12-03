// Four deliberate trapezoid barrier blocks: low and wide, a flat base, sides that taper to a
// narrower chamfered top, and one bold stripe band wrapped around each block (blue or cream).
// Heights vary, one leans a little and a smaller one lies knocked over on its side. No marks.
import * as THREE from "three";
import { CORAL, CORAL_ALT, BLUE, CREAM } from "./palette.mjs";
import { coral, cream, blue, band, fan, V, BLOCKS } from "./shared.mjs";

const L = 0.44, D = 0.42, LT = 0.36, DT = 0.22;
// Chamfered rectangle ring (half length hl, half depth hd, chamfer c) at local height y.
const rect = (hl, hd, y, c = 0.03) => [[hl, hd - c], [hl - c, hd], [-hl + c, hd], [-hl, hd - c], [-hl, -hd + c],
  [-hl + c, -hd], [hl - c, -hd], [hl, -hd + c]].map(([x, z]) => V(x, y, z));
// Size at height t (0 bottom, 1 top) of the tapered body.
const at = (H, t, y = t * H) => rect(L / 2 + (LT - L) * t / 2, D / 2 + (DT - D) * t / 2, y);

function block({ x, z, yaw, H, stripe, lean = 0, fallen, floor, s = 1 }) {
  const s0 = 0.34, s1 = 0.58, cr = 0.04;
  const rings = [at(H, 0), at(H, s0), at(H, s1), at(H, 1 - cr / H), rect(LT / 2 - 0.03, DT / 2 - 0.03, H, 0.015)];
  const center = V(0, H / 2, 0);
  for (const p of rings.flat().concat([center])) p.multiplyScalar(s);
  // Orientation: lean about the long axis, or roll onto the sloped side face, then yaw.
  const q = new THREE.Quaternion();
  if (fallen) {
    const n = V(0, (D - DT) / 2, H).normalize();
    q.setFromUnitVectors(n, V(0, -1, 0));
  } else q.setFromAxisAngle(V(1, 0, 0), lean);
  q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), yaw));
  const all = rings.flat().concat([center]);
  for (const p of all) p.applyQuaternion(q);
  const lift = floor - Math.min(...rings.flat().map((p) => p.y));
  for (const p of all) p.add(V(x, lift, z));
  const out = (p) => V().subVectors(p, center);
  const st = stripe === "blue" ? [blue, BLUE] : [cream, CREAM];
  band(coral, rings[0], rings[1], CORAL, out);
  band(st[0], rings[1], rings[2], st[1], out);
  band(coral, rings[2], rings[3], CORAL, out);
  band(coral, rings[3], rings[4], CORAL_ALT, out);
  const top = rings[4].reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(8);
  fan(coral, rings[4], top, CORAL_ALT, out);
  const bot = rings[0].reduce((a, p) => a.add(p), V(0, 0, 0)).divideScalar(8);
  fan(coral, rings[0], bot, CORAL, out);
}

export function buildBarriers() { for (const b of BLOCKS) block(b); }
