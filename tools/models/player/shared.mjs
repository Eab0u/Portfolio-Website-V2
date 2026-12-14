// Footballer-only soups (one per material), the seeded random stream, the pose skeleton, and helpers:
// a loft (profile swept along a polyline with per-point scale), round tubes and a subdivided geosphere.
// Generic helpers come from tools/models/lib/.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup, nrm } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ball } from "../lib/shapes.mjs";
import { extrude, chamfer, circle } from "../lib/extrude.mjs";
export { rr, V, band, fan, ball, extrude, chamfer, circle };

// Routes each face by its color step: sun-step faces to `warm`, the rest to `cool`, so the two halves
// can carry different emissive tints (a warm tint greys the shade, a cool tint greys the sun side).
// Colors in an optional `shadeSteps` set go to a third soup, `shade`, with its own tint.
// A set may carry `under`: a color used only on clearly downward faces (limb and neck undersides).
class SplitSoup extends Soup {
  warm = new Soup(); cool = new Soup(); shade = new Soup();
  tri(a, b, c, color, out) {
    (this.sunSteps.has(color) ? this.warm : this.shadeSteps?.has(color) ? this.shade : this.cool).tri(a, b, c, color, out);
    this.tris++;
  }
  lit(a, b, c, set, out) {
    const n = nrm(a, b, c);
    if (out && n.dot(out) < 0) n.negate();
    if (set.under && n.y < -0.3) this.tri(a, b, c, set.under, out);
    else super.lit(a, b, c, set, out);
  }
}

setSeed(20261115);
export const shirt = new Soup();
export const pale = new SplitSoup();
export const skin = new SplitSoup();
export const sock = new Soup();
export const dark = new Soup();
export const hair = new Soup();
export const glow = new Soup();
export const ballSoup = new Soup();
export const trim = new Soup();
export const grass = new Soup();
export const UP = V(0, 1, 0);
export const Z = V(0, 0, 1);

// Pose: running toward +x, left side at +z. Left leg forward, bent and planted on the grass, right leg
// kicked up behind: the thigh angles down and back, the knee bends about 90 degrees and the shin swings up behind;
// the shoulders counter-twist against the hips (right shoulder forward); arms counter-swing (right arm forward, left arm back).
export const BASE_Y = 0.15;
// The torso leans about 6 degrees further forward than upright running (neck and head pushed toward +x).
export const HIP = V(0.0, 1.02, 0), NECK = V(0.265, 1.59, 0), HEAD = V(0.37, 1.875, 0);
export const LEGS = {
  left: { hip: V(0.05, 1.0, 0.13), knee: V(0.42, 0.7, 0.22), ankle: V(0.23, 0.31, 0.16), toe: V(0.43, 0.31, 0.16), k: 1.2 },
  right: { hip: V(-0.05, 1.0, -0.15), knee: V(-0.5, 0.78, -0.22), ankle: V(-0.86, 1.06, -0.32), toe: V(-0.94, 1.0, -0.32), k: 1.02 },
};
export const ARMS = {
  right: { sh: V(0.27, 1.5, -0.28), el: V(0.47, 1.29, -0.5), hand: V(0.64, 1.61, -0.6), f: 0.35 },
  left: { sh: V(0.16, 1.47, 0.3), el: V(-0.17, 1.25, 0.6), hand: V(-0.18, 0.96, 0.86), f: 0.75 },
};

// Loft: sweep profile `prof` ([u, v] points, or a function of the ring index) along axis points `pts`, scaled by `sc[i]`.
// `side` sets the profile's u direction; pick(i, seg) may swap the color set per face.
export function loft(soup, pts, prof, sc, set, { side = Z, pick, caps = true } = {}) {
  const rings = pts.map((c, i) => {
    const a = V().subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize();
    const u = side.clone().addScaledVector(a, -side.dot(a)).normalize(), w = V().crossVectors(a, u);
    return (typeof prof === "function" ? prof(i) : prof).map(([pu, pv]) => c.clone().addScaledVector(u, pu * sc[i]).addScaledVector(w, pv * sc[i]));
  });
  for (let i = 0; i < pts.length - 1; i++) {
    const m = pts[i].clone().lerp(pts[i + 1], 0.5), ax = V().subVectors(pts[i + 1], pts[i]).normalize();
    const out = (p) => { const d = V().subVectors(p, m); return d.addScaledVector(ax, -d.dot(ax)); };
    band(soup, rings[i], rings[i + 1], set, out, pick ? (k) => pick(k, i) : undefined);
  }
  const n = pts.length - 1;
  if (caps === true || caps === "a") fan(soup, rings[0], pts[0], set, () => V().subVectors(pts[0], pts[1]));
  if (caps === true || caps === "b") fan(soup, rings[n], pts[n], set, () => V().subVectors(pts[n], pts[n - 1]));
  return rings;
}

// A round tube from a to b with n sides, radius ra at a and rb at b.
export const tube = (soup, a, b, ra, rb, set, opts = {}) =>
  extrude(soup, a, b, circle(ra, opts.n ?? 6, opts.k ?? 0.5), set, { scaleB: rb / ra, ...opts });

// A chamfered block bridging two limb segments (knee, elbow), so joints read as bevelled corners.
export const joint = (soup, a, b, size, set) => extrude(soup, a, b, chamfer(size, size, size * 0.3), set, { side: Z });

// Geosphere: icosahedron subdivided `div` times, radius r, stretched by `sy`. Calls emit(a, b, c, dir)
// for each face, where dir is the face centroid's unit direction from the center (before stretch).
export function geosphere(c, r, div, sy, emit) {
  const t = (1 + Math.sqrt(5)) / 2;
  const faces = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const raw = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
  let tri = faces.map((f) => f.map((i) => V(...raw[i]).normalize()));
  for (let d = 0; d < div; d++) {
    tri = tri.flatMap(([a, b, e]) => {
      const ab = a.clone().add(b).normalize(), be = b.clone().add(e).normalize(), ea = e.clone().add(a).normalize();
      return [[a, ab, ea], [ab, b, be], [ea, be, e], [ab, be, ea]];
    });
  }
  const place = (v) => V(v.x * r, v.y * r * sy, v.z * r).add(c);
  for (const [a, b, e] of tri) emit(place(a), place(b), place(e), a.clone().add(b).add(e).normalize());
}
