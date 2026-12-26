// The broken arch ring: chamfered wedge stones on both sides of the missing keystone, thin mint inlay
// lines on their faces, one slipping stone at the right break, and small chunks drifting off the gap.
import { CORE, INDIGO, SEAM, SHAFT_DARK } from "./palette.mjs";
import { PX, SPRING } from "./pillars.mjs";
import { block, chunk, place, seam, V, VIO, LAV, ROSE, ICE, BLUE } from "./shared.mjs";

const RI = PX - 0.088, RO = PX + 0.095, RAD = Math.PI / 180;
const at = (r, deg, z) => V(Math.cos(deg * RAD) * r, SPRING + 0.005 + Math.sin(deg * RAD) * r, z);

// Wedge between angles a0 < a1. Corner bits: 0 = far angle, 1 = outer radius, 2 = front.
function wedge(kind, a0, a1, { ri = RI, ro = RO, d = 0.18, head = 3.5, tail = 3.5, move, ...opts } = {}) {
  const g = 0.7, corners = Array.from({ length: 8 }, (_, i) =>
    at(i & 2 ? ro : ri, i & 1 ? a1 - g : a0 + g, i & 4 ? d / 2 : -d / 2));
  block(kind, corners, { cut: 0.014, puff: 0.005, glint: true, stepped: true, m: move, ...opts });
  for (const s of [1, -1]) inlay(a0 + head, a1 - tail, (s * d) / 2, s, move);
}

// A thin raised mint strip along the ring at mid radius, with beveled sides.
function inlay(a0, a1, z, s, move) {
  const r = (RI + RO) / 2 - 0.028, w = 0.0085, n = 2, lift = 0.0065 * s, sink = -0.004 * s;
  const P = (rad, k, dz) => { const p = at(rad, a0 + ((a1 - a0) * k) / n, z + dz); return move ? p.applyMatrix4(move) : p; };
  const out = V(0, 0, s);
  for (let k = 0; k < n; k++) {
    const rows = [[r - w - 0.004, sink], [r - w, lift], [r + w, lift], [r + w + 0.004, sink]];
    for (let q = 0; q < 3; q++) {
      const [ra, za] = rows[q], [rb, zb] = rows[q + 1], a = P(ra, k, za), b = P(ra, k + 1, za), c = P(rb, k + 1, zb), d = P(rb, k, zb);
      seam.lit(a, b, c, SEAM, out); seam.lit(a, c, d, SEAM, out);
    }
  }
}

// A move that turns around the point (x, y) by rz and then shifts it.
const turn = (x, y, rz, dx, dy, dz = 0) => place(x + dx, y + dy, dz, 0, 0.1, rz).multiply(place(-x, -y, 0));

export function buildArch() {
  // Left side: three stones up to the gap, the last one broken at its tip.
  wedge(VIO, 157, 180, { groove: SHAFT_DARK });
  wedge(LAV, 133, 157, { groove: LAV.alt, ro: RO + 0.014, d: 0.196, chips: { 7: 0.04 } });
  wedge(ROSE, 110, 133, { d: 0.186, head: 6, core: [0, CORE, INDIGO], chips: { 6: 0.045, 2: 0.055 } });
  // Right side: two stones and a smaller one slipping loose.
  wedge(LAV, 0, 24, { groove: LAV.alt, alt: true, d: 0.19, chips: { 6: 0.045 } });
  wedge(VIO, 24, 47, { groove: SHAFT_DARK, ro: RO + 0.01, d: 0.18, chips: { 3: 0.05 } });
  const p = at((RI + RO) / 2, 56, 0);
  wedge(ROSE, 48.5, 65, { d: 0.17, ro: RO - 0.012, tail: 5, core: [1, CORE, INDIGO], chips: { 7: 0.03, 3: 0.03 }, move: turn(p.x, p.y, -0.14, 0.022, 0.03, 0.006) });
}

export function buildChunks() {
  chunk(LAV, 0.035, 1.05, 0.03, 0.038);
  chunk(ICE, 0.12, 1.12, -0.04, 0.026);
  chunk(ROSE, -0.05, 1.135, -0.02, 0.02);
  chunk(BLUE, 0.44, 0.95, 0.05, 0.03);
  chunk(ROSE, 0.475, 0.53, 0.05, 0.024);
  chunk(LAV, 0.5, 0.44, -0.03, 0.017);
  chunk(ICE, -0.48, 0.42, 0.06, 0.02);
}
