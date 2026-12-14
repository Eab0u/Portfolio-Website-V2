// The lantern: a violet cup with a sun rim, a tall faceted sun-yellow crystal (pale tips, sun body, deep
// amber lower facets), six thick bevelled violet struts seated in the cup rim and the roof rim, a wide
// violet roof with a sun knob and spike, and ten small warm-yellow fireflies around the light and vine.
import { VIOLET, VIOLET_DEEP, SUN, CRYSTAL as CR, CRYSTAL_TIP, CRYSTAL_LOW, FIREFLY } from "./palette.mjs";
import { violet, sunny, crystal, flies, V, band, fan, ball, extrude, chamfer, circle, ringAround, POST_TOP, CUP_Y, CRYSTAL, CAP_Y } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";

const UPV = V(0, 1, 0), OCT = circle(1, 8), HEX = circle(1, 6, 0);

function gem() {
  const { y0, y1, r } = CRYSTAL, h = y1 - y0, ring = (y, s) => ringAround(V(0, y, 0), UPV, r * s, 6, 0.5);
  const a = ring(y0 + h * 0.2, 0.8), m = ring(y0 + h * 0.45, 1.0), b = ring(y0 + h * 0.66, 0.98), c = ring(y0 + h * 0.82, 0.68), out = (p) => V(p.x, 0, p.z);
  fan(crystal, a, V(0, y0, 0), CRYSTAL_LOW, (p) => V(p.x, -0.6, p.z));
  band(crystal, a, m, CRYSTAL_LOW, (p) => V(p.x, -0.2, p.z), (i) => (i % 2 ? CRYSTAL_LOW : CR));
  band(crystal, m, b, CR, out, (i) => (i % 2 ? CR : CRYSTAL_TIP));
  band(crystal, b, c, CRYSTAL_TIP, (p) => V(p.x, 0.5, p.z));
  fan(crystal, c, V(0, y1, 0), CRYSTAL_TIP, (p) => V(p.x, 0.8, p.z));
}

function firefly(x, y, z, s) {
  const p = [V(s, 0, 0), V(-s, 0, 0), V(0, s * 1.3, 0), V(0, -s * 1.3, 0), V(0, 0, s), V(0, 0, -s)].map((q) => q.add(V(x, y, z)));
  const F = [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [0, 4, 3], [4, 1, 3], [1, 5, 3], [5, 0, 3]];
  for (const [i, j, k] of F) flies.lit(p[i], p[j], p[k], FIREFLY, V().add(p[i]).add(p[j]).add(p[k]).divideScalar(3).sub(V(x, y, z)));
}

export function buildLantern() {
  stack(violet, 0, 0, [[POST_TOP, 0.25], [CUP_Y - 0.04, 0.32], [CUP_Y, 0.34]], OCT, () => VIOLET, true);
  stack(sunny, 0, 0, [[CUP_Y - 0.01, 0.34], [CUP_Y + 0.02, 0.36], [CUP_Y + 0.05, 0.33]], OCT, () => SUN, false);
  gem();
  // Six struts from the cup rim (seated in it) bowing out and back into the roof rim.
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + Math.PI / 6, d = V(Math.cos(a), 0, Math.sin(a));
    const pts = [[0.31, CUP_Y + 0.01], [0.36, CUP_Y + 0.18], [0.35, CUP_Y + 0.38], [0.3, CAP_Y + 0.02]].map(([r, y]) => d.clone().multiplyScalar(r).setY(y));
    for (let i = 0; i < pts.length - 1; i++) extrude(violet, pts[i], pts[i + 1], chamfer(0.09, 0.09, 0.024), VIOLET, { side: d });
    ball(sunny, pts[1].clone().lerp(pts[2], 0.5).addScaledVector(d, 0.045), 0.045, SUN);
  }
  // Roof: a rim ring the struts sit in, a wide flared roof, a sun knob and spike.
  stack(violet, 0, 0, [[CAP_Y - 0.02, 0.27], [CAP_Y, 0.36], [CAP_Y + 0.05, 0.38], [CAP_Y + 0.08, 0.33], [CAP_Y + 0.2, 0.08]], OCT,
    (i) => (i === 0 ? VIOLET_DEEP : VIOLET), true);
  stack(sunny, 0, 0, [[CAP_Y + 0.045, 0.385], [CAP_Y + 0.06, 0.39], [CAP_Y + 0.075, 0.34]], OCT, () => SUN, false);
  ball(sunny, V(0, CAP_Y + 0.25, 0), 0.07, SUN);
  fan(sunny, ringAround(V(0, CAP_Y + 0.29, 0), UPV, 0.03, 5), V(0, CAP_Y + 0.4, 0), SUN, (p) => V(p.x, 0.2, p.z));
  [[0.55, 2.0, 0.15], [-0.5, 1.85, 0.3], [0.3, 1.55, -0.5], [-0.35, 2.3, -0.3], [0.58, 1.35, -0.08], [-0.4, 1.1, 0.42],
    [0.42, 0.9, 0.35], [-0.55, 1.5, -0.2], [0.1, 2.4, 0.45], [0.48, 1.12, -0.42]].forEach(([x, y, z]) => firefly(x, y, z, 0.022));
}
