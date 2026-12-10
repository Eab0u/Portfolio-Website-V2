// Back and side walls in three blue value bands (light upper, mid, darker plinth) with chamfered
// corners. Back: dark ribs, two framed doorways with small lamps, a sun band between the door row
// and the roof, sand windows and a garnet top band. Sides: a light band under each garnet rail,
// a light front pier with a sand cap, two sand vents and a dark plinth. No marks.
import { WALL, WALL_HI, WALL_LOW, BLUE, GARNET, GARNET_LOW, CREAM, SAND, SUN, GLOW } from "./palette.mjs";
import { walls, blue, garnet, cream, sand, sunny, glow, extrude, rect, chamfer, V, G, TIER, BACK, box, prism } from "./shared.mjs";

const { W } = TIER;
export const SIDE = { zf: 0.5, yf: 0.34, zb: -0.9, yb: BACK.top, t: 0.09 };
const up = (y0, y1, x, z, w, d, c, set, soup = walls) => extrude(soup, V(x, y0, z), V(x, y1, z), chamfer(w, d, c), set, { caps: "b" });

function backWall() {
  const z0 = BACK.z0, zc = (BACK.z0 + BACK.z1) / 2, d = BACK.z1 - BACK.z0, w = 2 * W + 0.02;
  up(G, 0.2, 0, zc, w, d, 0.06, WALL_LOW);
  up(0.2, 0.6, 0, zc, w, d, 0.06, WALL);
  up(0.6, BACK.top, 0, zc, w, d, 0.06, WALL_HI);
  // Facing the seats, above the top tier.
  box(garnet, -W, W, 0.74, 0.8, BACK.z1, BACK.z1 + 0.014, GARNET_LOW);
  box(blue, -W, W, 0.84, 0.87, BACK.z1, BACK.z1 + 0.012, BLUE);
  for (const x of [-1.05, -0.35, 0.35, 1.05]) up(G, BACK.top - 0.04, x, z0 - 0.015, 0.08, 0.05, 0.015, WALL_LOW);
  box(sunny, -W, W, 0.52, 0.575, z0 - 0.05, z0, SUN);
  box(garnet, -W, W, 0.88, 0.93, z0 - 0.05, z0, GARNET_LOW);
  for (const c of [-0.7, 0, 0.7]) for (const dx of [-0.14, 0.14]) box(sand, c + dx - 0.08, c + dx + 0.08, 0.68, 0.79, z0 - 0.02, z0, SAND);
  for (const x of [-0.7, 0.7]) {
    box(cream, x - 0.13, x + 0.13, G, 0.38, z0 - 0.02, z0, CREAM);
    box(blue, x - 0.09, x + 0.09, G, 0.34, z0 - 0.03, z0 - 0.02, BLUE);
    box(glow, x - 0.05, x + 0.05, 0.42, 0.46, z0 - 0.035, z0, GLOW);
  }
}

function sideWalls() {
  const { zf, yf, zb, yb, t } = SIDE, k = (yb - yf) / (zf - zb), yAt = (z) => yf + (zf - z) * k;
  for (const s of [-1, 1]) {
    const x0 = s > 0 ? W : -W - t, x1 = x0 + t, xc = (x0 + x1) / 2, ox = s > 0 ? x1 : x0 - 0.012;
    prism(walls, x0, x1, [[zf, G], [zf, yf - 0.05], [zf - 0.08, yAt(zf - 0.08)], [zb, yb], [zb, G]], WALL);
    // Light band under the rail on the outer face, and a dark plinth at the bottom.
    prism(walls, ox, ox + 0.012, [[zf - 0.1, yAt(zf - 0.1)], [zb, yb], [zb, yb - 0.17], [zf - 0.1, yAt(zf - 0.1) - 0.17]], WALL_HI);
    box(walls, ox, ox + 0.012, G, G + 0.14, zb, zf - 0.08, WALL_LOW);
    extrude(garnet, V(xc, yf + 0.012, zf + 0.012), V(xc, yb + 0.012, zb), rect(t + 0.03, 0.035), GARNET, { side: V(1, 0, 0) });
    // Front pier: a light chamfered post with a sand cap.
    up(G, yf - 0.02, xc, zf - 0.03, t + 0.04, 0.11, 0.025, WALL_HI);
    up(yf - 0.02, yf + 0.07, xc, zf - 0.03, t + 0.06, 0.13, 0.025, SAND, sand);
    for (const z of [-0.18, -0.52]) box(sand, ox, ox + 0.014, 0.28, 0.38, z - 0.07, z + 0.07, SAND);
  }
}

export function buildWalls() { backWall(); sideWalls(); }
