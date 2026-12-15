// Hazard band on the lower mast: on the front, back and left faces (the right face has the ladder), a
// muted sun band painted on the flat face with three muted coral chevrons pointing up, above the leg tops.
import { HAZARD_SUN as SUN, HAZARD_CORAL as CORAL } from "./palette.mjs";
import { sunny, coral, V, hw } from "./shared.mjs";

const YA = 0.78, YB = 1.0;

function quad(soup, n, pts, set) {
  soup.lit(pts[0], pts[1], pts[2], set, n); soup.lit(pts[0], pts[2], pts[3], set, n);
}

function face(n) {
  const t = V(-n.z, 0, n.x), P = (u, y, off) => V(0, y, 0).addScaledVector(n, hw(y) + off).addScaledVector(t, u * 0.66 * hw(y));
  quad(sunny, n, [P(-1, YA, 0.003), P(1, YA, 0.003), P(1, YB, 0.003), P(-1, YB, 0.003)], SUN);
  for (const yb of [YA + 0.02, YA + 0.085, YA + 0.15]) {
    const s = 0.045, th = 0.024;
    quad(coral, n, [P(-0.95, yb, 0.006), P(0, yb + s, 0.006), P(0, yb + s + th, 0.006), P(-0.95, yb + th, 0.006)], CORAL);
    quad(coral, n, [P(0, yb + s, 0.006), P(0.95, yb, 0.006), P(0.95, yb + th, 0.006), P(0, yb + s + th, 0.006)], CORAL);
  }
}

export function buildHazard() {
  for (const n of [V(0, 0, 1), V(0, 0, -1), V(-1, 0, 0)]) face(n);
}
