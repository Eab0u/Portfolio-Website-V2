// The arch: one chamfered section swept from pylon to pylon in 12 segments. Its tone follows the face
// direction: violet on top, mid violet on the sides, dark violet below, a light tint on the upper bevels.
// Sun collars sit on the shoulders; the crown has a pale keystone band and a small cap with a coral pip.
import { V, violet, pale, sunny, pip, PATH, SEGS, CROWN, DEPTH, THICK, scaleAt } from "./shared.mjs";
import { chamfer, extrude } from "../lib/extrude.mjs";
import { loft } from "../lib/forms.mjs";
import { stack, ngon } from "../lib/plate.mjs";
import { TOP, SIDE, UNDER, EDGE, EDGE_LOW, PALE, PALE_LOW, PIP, SUN } from "./palette.mjs";

// Section faces in chamfer() order, with the path running right to left (v points outward).
const FACES = [EDGE, TOP, EDGE, SIDE, EDGE_LOW, UNDER, EDGE_LOW, SIDE];

export function buildArch() {
  loft(violet, PATH, chamfer(DEPTH, THICK, 0.075), PATH.map((_, i) => scaleAt(i)), TOP, { pick: (k) => FACES[k] });
  for (const i of [2, SEGS - 3]) {
    const [a, b] = [PATH[i], PATH[i + 1]], dir = b.clone().sub(a).normalize();
    wrap(sunny, a.clone().lerp(b, 0.5), dir, scaleAt(i + 0.5), 0.026, SUN);
  }
  wrap(pale, PATH[SEGS / 2], V(1, 0, 0), scaleAt(SEGS / 2), 0.1, PALE);
  const y = CROWN + (THICK * 0.72) / 2 + 0.024;
  stack(pale, 0, 0, [[y, 1], [y + 0.03, 1], [y + 0.05, 0.7]], ngon(0, 0, 0.07, 6), () => PALE_LOW);
  stack(pip, 0, 0, [[y + 0.05, 1], [y + 0.075, 1.25], [y + 0.12, 0.5]], ngon(0, 0, 0.032, 6), () => PIP);
}

// A band around the arch at p, running h each way along dir.
function wrap(soup, p, dir, k, h, set) {
  extrude(soup, p.clone().addScaledVector(dir, -h), p.clone().addScaledVector(dir, h), chamfer(DEPTH * k + 0.05, THICK * k + 0.05, 0.075), set, { side: V(0, 0, 1) });
}
