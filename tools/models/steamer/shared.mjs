// Steamer-only soups (one per material), a lathe helper with per-face color picks, and the layout.
import { setSeed, rr } from "../lib/rng.mjs";
import { V, Soup } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { ringAround, ball } from "../lib/shapes.mjs";
import { extrude, circle } from "../lib/extrude.mjs";
import { SAND, SAND_DEEP, LIP, SAND_TOP, MINT_RIB, MINT_TOP } from "./palette.mjs";
export { rr, V, band, fan, ringAround, ball, extrude, circle };

setSeed(20261214);
const sandTops = [SAND, SAND_DEEP, LIP].map((s) => [s, SAND_TOP]);
export const sand = new Soup(new Map(sandTops));  // bamboo trays and pegs
export const mint = new Soup(new Map([[MINT_RIB, MINT_TOP]])); // lid (only the light ribs get the top highlight)
export const coral = new Soup(); // knob and lamp stem
export const handles = new Soup(); // deep mint bar handles
export const lamp = new Soup();  // glowing sun lamp
export const steam = new Soup(); // steam wisps
export const glow = new Soup();  // lid top ring warmed by the lamp
export const UP = V(0, 1, 0);

// Layout: centered on x/z, standing on y = 0. Three trays of height TRAY_H and radius R, then the lid.
export const N = 16, R = 0.62, TRAY_H = 0.18, LID_R = R * 1.09, LID_Y = 3 * TRAY_H;

// Lathe around the y axis: rows [[y, r], ...]; pick(row, face) gives each face's color set.
export function lathe(soup, rows, pick, cap = false) {
  const rings = rows.map(([y, r]) => ringAround(V(0, y, 0), UP, r, N, 0.5));
  for (let i = 0; i < rows.length - 1; i++) {
    const c = V(0, (rows[i][0] + rows[i + 1][0]) / 2, 0), dr = rows[i][1] - rows[i + 1][1];
    band(soup, rings[i], rings[i + 1], pick(i, 0), (p) => V(p.x - c.x, dr * 0.6, p.z - c.z), (k) => pick(i, k));
  }
  if (cap === "top") fan(soup, rings[rings.length - 1], V(0, rows[rows.length - 1][0], 0), pick(rows.length - 2, 0), () => UP);
  if (cap === "bottom") fan(soup, rings[0], V(0, rows[0][0], 0), pick(0, 0), () => V(0, -1, 0));
  return rings;
}
