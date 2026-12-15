// One lamp of the head, built in the head's local frame (lens toward +z): a deep night housing with a
// darker chamfered bezel and a recessed glowing lens in three facets (an ice bevel, a darker ice inner
// step, an ice-tinted off-white center) with a glowing sun core ring, under a night-violet visor with a
// thin ice edge line.
import { NIGHT, BEZEL, VISOR, LENS_EDGE, LENS_STEP, LENS_CENTER, ICE_EDGE, LENS_SUN } from "./palette.mjs";
import { V, chamfer } from "./shared.mjs";
import { walls, ring, face, brick, ngon } from "../lib/plate.mjs";

export const LW = 0.29, LH = 0.22;
const Z0 = 0.03, Z1 = 0.16, ZL = 0.12;
const move = (P, x, y) => P.map(([u, v]) => [u + x, v + y]);

export function lamp(t, cx, cy) {
  // Nested outlines built directly (repeated insets would fold the small chamfer corners inside out).
  const o = (d, c) => move(chamfer(LW - 2 * d, LH - 2 * d, c), cx, cy);
  const P = o(0, 0.03), B = o(0.012, 0.026), I = o(0.03, 0.022), E = o(0.046, 0.018), S = o(0.056, 0.015), Cn = o(0.062, 0.013);
  walls(t.night, P, Z0, Z1 - 0.012, NIGHT);
  ring(t.night, P, Z1 - 0.012, B, Z1, BEZEL, 1);
  ring(t.night, B, Z1, I, Z1, BEZEL, 1);
  walls(t.night, I, ZL, Z1, BEZEL, { inward: true });
  // Lens: a bevel rising from the rim, a darker flat step, then the raised center.
  ring(t.ice, I, ZL, E, ZL + 0.01, LENS_EDGE, (p) => V(p.x - cx, p.y - cy, 0.6));
  ring(t.ice, E, ZL + 0.01, S, ZL + 0.01, LENS_STEP, 1);
  ring(t.ice, S, ZL + 0.01, Cn, ZL + 0.016, LENS_STEP, (p) => V(p.x - cx, p.y - cy, 0.6));
  face(t.cream, Cn, ZL + 0.016, LENS_CENTER, 1);
  ring(t.sun, ngon(cx, cy, 0.04, 10), ZL + 0.02, ngon(cx, cy, 0.026, 10), ZL + 0.02, LENS_SUN, 1);
  // Visor: a night-violet blade along the top edge sloping out and down, with a thin ice edge line.
  const vy = cy + LH / 2 + 0.008;
  brick(t.night, V(cx, vy, Z1 + 0.03), V(LW / 2 + 0.01, 0, 0), V(0, 0.008, 0), V(0, -0.012, 0.05), VISOR);
  brick(t.ice, V(cx, vy - 0.012, Z1 + 0.081), V(LW / 2 + 0.006, 0, 0), V(0, 0.004, 0), V(0, 0, 0.003), ICE_EDGE);
}
