// Pit garage soups (one per material), the layout, and small box, prism and tire helpers.
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { extrude, rect, chamfer, circle } from "../lib/extrude.mjs";
import { ringAround } from "../lib/shapes.mjs";
export { V, extrude, rect, chamfer, circle };

export const ice = new Soup();
export const violet = new Soup();
export const indigo = new Soup(); // floors and interior, darker so the open bays read as openings
export const coral = new Soup();
export const sunny = new Soup();
export const rubber = new Soup();
export const glass = new Soup();
export const glow = new Soup(); // mint light strips and lamps

// Layout: x across the two bays, open front at z = Z1. F is the floor height, W the outer half width.
export const F = 0.12, W = 1.5, T = 0.12, Z0 = -0.7, Z1 = 0.6;
export const SLAB = { x: 1.93, z0: -1.1, z1: 1.27 };
export const OPEN = 1.62; // top of the bay openings
export const BAY = { x: 0.74, hw: 0.6 }; // bay centers at +-x, half width of each opening
// Underside of the roof as [z, y]: rear eave, ridge, front wall, canopy edge.
export const ROOF = [[-0.94, 1.64], [-0.12, 2.24], [Z1, 1.83], [0.95, 1.73]];
export const RT = 0.1; // roof thickness, measured straight up
export const under = (z) => {
  const i = z < ROOF[1][0] ? 0 : z < ROOF[2][0] ? 1 : 2, [a, b] = [ROOF[i], ROOF[i + 1]];
  return a[1] + ((z - a[0]) / (b[0] - a[0])) * (b[1] - a[1]);
};

export function quad(soup, a, b, c, d, set, out) { soup.lit(a, b, c, set, out); soup.lit(a, c, d, set, out); }

// Axis-aligned box. `faces` lists the sides to build: B back, R right, F front, L left, T top, D down.
// Faces that rest on another part are left out to save triangles.
export function box(soup, x0, x1, y0, y1, z0, z1, set, faces = "BRFLT") {
  const B = [V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1)], U = B.map((p) => V(p.x, y1, p.z));
  const side = [["B", V(0, 0, -1)], ["R", V(1, 0, 0)], ["F", V(0, 0, 1)], ["L", V(-1, 0, 0)]];
  side.forEach(([k, out], i) => { const j = (i + 1) % 4; if (faces.includes(k)) quad(soup, B[i], B[j], U[j], U[i], set, out); });
  if (faces.includes("T")) quad(soup, ...U, set, V(0, 1, 0));
  if (faces.includes("D")) quad(soup, ...B, set, V(0, -1, 0));
}

// Chamfered bar between two points (long hard edges that should catch a highlight).
export const bar = (soup, a, b, w, d, set, c = 0.02, caps = true) => extrude(soup, a, b, chamfer(w, d, c), set, { caps, side: a.x === b.x ? V(1, 0, 0) : V(0, 1, 0) });

// Convex [z, y] outline swept along x.
export function prism(soup, x0, x1, pts, set) {
  const n = pts.length, cz = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n;
  extrude(soup, V(x0, cy, cz), V(x1, cy, cz), pts.map(([z, y]) => [z - cz, cy - y]), set, { side: V(0, 0, 1) });
}

// A tire at c with its axle along `axis`: tread, beveled shoulders, and a recessed rim with a hub cap on
// the +axis side (both sides when `both`).
export function tire(c, axis, r, w, sets, both = false) {
  const [tread, wall, rim, hub] = sets, n = 8, ax = axis.clone().normalize();
  const at = (d, k) => ringAround(c.clone().addScaledVector(ax, d * w), ax, r * k, n, 0.25);
  const radial = (p) => { const v = V().subVectors(p, c); return v.addScaledVector(ax, -v.dot(ax)); };
  band(rubber, at(-0.28, 1), at(0.28, 1), tread, radial);
  for (const s of both ? [1, -1] : [1]) {
    const o = ax.clone().multiplyScalar(s);
    band(rubber, at(s * 0.28, 1), at(s * 0.5, 0.86), tread, (p) => radial(p).add(o.clone().multiplyScalar(r * 0.3)));
    band(rubber, at(s * 0.5, 0.86), at(s * 0.5, 0.56), wall, () => o);
    fan(rim[0], at(s * 0.5, 0.56), c.clone().addScaledVector(ax, s * w * 0.3), rim[1], () => o);
    if (hub) fan(hub[0], ringAround(c.clone().addScaledVector(ax, s * w * 0.42), ax, r * 0.2, 5), c.clone().addScaledVector(ax, s * w * 0.62), hub[1], () => o);
  }
}
