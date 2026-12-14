// The board: an arched honey-wood slab between the posts. Front: a raised frame with a chamfered
// outer edge and an inner bevel around the recessed coral field. Back: five planks in two wood values
// with deep seams, and two chamfered battens with sun nail heads.
import { WOOD, WOOD_ALT, WOOD_DEEP, PAINT, SUN, STUD, CREAM, POST_FOOT, FRAME, CAP, BACK_CORAL, BACK_CREAM, BAND_MINT } from "./palette.mjs";
import { wood, paint, sunny, cream, mint, backCream, V, fan, ringAround, OUTLINE, HW, B, T, ZB, ZF, ZR, archY } from "./shared.mjs";
import { walls, face, ring, inset, slab, box } from "../lib/plate.mjs";

export const O = OUTLINE, O0 = inset(O, 0.016), O1 = inset(O, 0.075), O2 = inset(O, 0.095);
const CENTER = [0, (B + T) / 2];

// A small domed nail head facing dir (1 front, -1 back) at (x, y, z).
export function stud(x, y, z, r = 0.022, dir = 1, set = STUD) {
  const ring6 = ringAround(V(x, y, z), V(0, 0, dir), r, 6, 0.5);
  fan(sunny, ring6, V(x, y, z + dir * r * 0.8), set, (p) => V(p.x - x, p.y - y, dir * 0.5));
}

function front() {
  // Edge: the arch top is a sun-yellow cap, the sides and bottom honey wood.
  walls(wood, O, ZB, ZR - 0.016, WOOD, { pick: (i) => (i >= 2 && i <= 9 ? CAP : POST_FOOT) });
  ring(wood, O, ZR - 0.016, O0, ZR, WOOD, 1);
  ring(wood, O0, ZR, O1, ZR, FRAME, 1);
  // Inner bevel slopes in and back to the painted field.
  ring(wood, O1, ZR, O2, ZF, POST_FOOT, (p) => V((CENTER[0] - p.x) * 2, (CENTER[1] - p.y) * 2, 1));
  face(paint, O2, ZF, PAINT, 1, CENTER);
  // Nail heads on the frame: bottom corners, shoulders and the bottom middle.
  const k = HW - 0.045;
  [[-k, B + 0.045], [k, B + 0.045], [-k, T - 0.01], [k, T - 0.01], [0, B + 0.045]].forEach(([x, y]) => stud(x, y, ZR, 0.05));
}

function back() {
  // Planks: horizontal boards up to the shoulder, then the arched top board.
  const ys = [B, 1.165, 1.33, 1.495, T];
  for (let i = 0; i < 4; i++) face(i === 2 ? backCream : paint, box(-HW, ys[i], HW, ys[i + 1]), ZB, i === 2 ? BACK_CREAM : BACK_CORAL, -1);
  face(paint, O.slice(2), ZB, BACK_CORAL, -1, [0, T + 0.05]);
  // A mint stripe across the back at the emblem height.
  face(mint, box(-HW + 0.01, 1.36, HW - 0.01, 1.44), ZB - 0.006, BAND_MINT, -1);
  // Seams between the planks, a hair behind the back face.
  for (let i = 1; i < ys.length; i++) face(wood, box(-HW + 0.01, ys[i] - 0.009, HW - 0.01, ys[i] + 0.009), ZB - 0.003, WOOD_DEEP, -1);
  // Two battens with chamfered backs and two nail heads each.
  for (const x of [-0.52, 0.52]) {
    slab(wood, box(x - 0.055, B + 0.035, x + 0.055, archY(x) - 0.05), ZB - 0.04, ZB, POST_FOOT, 0.012, -1);
    stud(x, B + 0.12, ZB - 0.04, 0.045, -1);
    stud(x, archY(x) - 0.14, ZB - 0.04, 0.045, -1);
  }
  // A painted emblem on the back: a sun diamond with a cream ring and a coral heart.
  const Y = 1.4, dia = (r) => [[0, Y - r], [r * 0.8, Y], [0, Y + r], [-r * 0.8, Y]];
  slab(sunny, dia(0.2), ZB - 0.012, ZB, SUN, 0.006, -1);
  ring(cream, dia(0.15), ZB - 0.015, dia(0.12), ZB - 0.015, CREAM, -1);
  face(sunny, dia(0.09), ZB - 0.016, SUN, -1);
}

export function buildBoard() {
  front();
  back();
}
