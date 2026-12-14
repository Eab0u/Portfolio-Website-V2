// Swept and round forms shared by model generators: `skin` bridges a list of point rings into lit quads,
// `loft` sweeps a 2D profile along a polyline with per-point scale, `tube` is a round tapered rod, and
// `geosphere` subdivides an icosahedron and hands every face to a callback.
import { V } from "./soup.mjs";
import { band, fan } from "./rings.mjs";
import { extrude, circle } from "./extrude.mjs";

const avg = (ring) => ring.reduce((s, p) => s.add(p), V()).divideScalar(ring.length);

// Rings must have equal length and run the same way round. Each face's outward hint points away from
// its segment's axis (ring center to ring center). opts: { pick(k, seg) per-face set, caps: true, "a" or "b" }.
export function skin(soup, rings, set, opts = {}) {
  const cs = rings.map(avg);
  for (let i = 0; i < rings.length - 1; i++) {
    const m = cs[i].clone().lerp(cs[i + 1], 0.5), ax = V().subVectors(cs[i + 1], cs[i]).normalize();
    const out = (p) => { const d = V().subVectors(p, m); return d.addScaledVector(ax, -d.dot(ax)); };
    band(soup, rings[i], rings[i + 1], set, out, opts.pick ? (k) => opts.pick(k, i) : undefined);
  }
  const n = rings.length - 1, caps = opts.caps ?? false;
  if (caps === true || caps === "a") fan(soup, rings[0], cs[0], set, () => V().subVectors(cs[0], cs[1]));
  if (caps === true || caps === "b") fan(soup, rings[n], cs[n], set, () => V().subVectors(cs[n], cs[n - 1]));
  return cs;
}

// Sweep `prof` ([u, v] points, or a function of the point index) along `pts`, scaled by sc[i] (a number
// or [su, sv]). `side` sets the profile's u direction (it falls back to x when it runs along the axis).
export function loft(soup, pts, prof, sc, set, { side = V(0, 0, 1), ...opts } = {}) {
  const rings = pts.map((c, i) => {
    const a = V().subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize();
    const s = Math.abs(side.dot(a)) > 0.95 ? V(1, 0, 0) : side;
    const u = s.clone().addScaledVector(a, -s.dot(a)).normalize(), w = V().crossVectors(a, u);
    const [su, sv] = Array.isArray(sc[i]) ? sc[i] : [sc[i], sc[i]];
    return (typeof prof === "function" ? prof(i) : prof).map(([pu, pv]) => c.clone().addScaledVector(u, pu * su).addScaledVector(w, pv * sv));
  });
  skin(soup, rings, set, opts);
  return rings;
}

// A round tube from a to b with n sides (opts.n, default 6), radius ra at a and rb at b.
export const tube = (soup, a, b, ra, rb, set, opts = {}) =>
  extrude(soup, a, b, circle(ra, opts.n ?? 6, opts.k ?? 0.5), set, { scaleB: rb / ra, ...opts });

// Icosahedron subdivided `div` times around c with radii r ([rx, ry, rz] or one number). Calls
// emit(a, b, c, dir) per face, where dir is the face's unit direction from the center before scaling.
export function geosphere(c, r, div, emit) {
  const t = (1 + Math.sqrt(5)) / 2, [rx, ry, rz] = Array.isArray(r) ? r : [r, r, r];
  const raw = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  let tri = F.map((f) => f.map((i) => V(...raw[i]).normalize()));
  for (let d = 0; d < div; d++) {
    tri = tri.flatMap(([a, b, e]) => {
      const ab = a.clone().add(b).normalize(), be = b.clone().add(e).normalize(), ea = e.clone().add(a).normalize();
      return [[a, ab, ea], [ab, b, be], [ea, be, e], [ab, be, ea]];
    });
  }
  const place = (v) => V(v.x * rx, v.y * ry, v.z * rz).add(c);
  for (const [a, b, e] of tri) emit(place(a), place(b), place(e), a.clone().add(b).add(e).normalize());
}
