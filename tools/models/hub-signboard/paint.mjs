// Painted front: a cream border line inside the frame, a sun-yellow stripe across the field, a raised
// medallion on the stripe (sun rim, cream face, a coral head-and-shoulders bust: the "About" picture),
// and four folk flowers (cream petals, sun hearts) in the corners of the coral field. No text.
import { CREAM, SUN, SUN_DEEP, PAINT_DEEP, PETAL_MINT } from "./palette.mjs";
import { cream, sunny, paint, mint, ZF, HW } from "./shared.mjs";
import { O2 } from "./board.mjs";
import { walls, face, ring, inset, slab, ngon, arc, box } from "../lib/plate.mjs";

export const MED = { x: 0, y: 1.4, r: 0.21 };
const ZM = ZF + 0.04; // medallion rim front

function borderLine() {
  ring(cream, inset(O2, 0.03), ZF + 0.004, inset(O2, 0.058), ZF + 0.004, CREAM, 1);
}

function stripe() {
  const x = HW - 0.095 - 0.058;
  slab(sunny, box(-x, MED.y - 0.065, x, MED.y + 0.065), ZF, ZF + 0.012, SUN, 0.006, 1);
  // Two thin deeper-sun pinstripes along the stripe edges.
  for (const y of [MED.y - 0.045, MED.y + 0.045]) face(sunny, box(-x, y - 0.006, x, y + 0.006), ZF + 0.015, SUN_DEEP, 1);
}

function medallion() {
  const { x, y, r } = MED, N = 12;
  const outer = ngon(x, y, r, N), bevel = ngon(x, y, r - 0.014, N), lip = ngon(x, y, r - 0.04, N);
  walls(sunny, outer, ZF, ZM - 0.012, SUN);
  ring(sunny, outer, ZM - 0.012, bevel, ZM, SUN, 1);
  ring(sunny, bevel, ZM, lip, ZM, SUN, 1);
  walls(sunny, lip, ZM - 0.01, ZM, SUN_DEEP, { inward: true });
  face(cream, lip, ZM - 0.01, CREAM, 1);
  // Bust: a round head over rounded shoulders, raised from the cream face.
  const z0 = ZM - 0.01, z1 = ZM + 0.012;
  slab(paint, ngon(x, y + 0.055, 0.058, 10), z0, z1, PAINT_DEEP, 0.008, 1);
  const shoulders = arc(x, y - 0.12, 0.115, 0, Math.PI, 8).map(([px, py]) => [px, y - 0.12 + (py - (y - 0.12)) * 0.82]);
  slab(paint, shoulders, z0, z1, PAINT_DEEP, 0.008, 1, { c: [x, y - 0.1] });
}

// A five-petal flower: a star outline (petal tips and notches) with a sun heart.
function flower(cx, cy, r) {
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI / 2 + (i / 10) * Math.PI * 2, k = i % 2 ? 0.48 : 1;
    return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k];
  });
  face(mint, star, ZF + 0.008, PETAL_MINT, 1, [cx, cy]);
  face(sunny, ngon(cx, cy, r * 0.4, 6), ZF + 0.012, SUN, 1);
}

export function buildPaint() {
  borderLine();
  stripe();
  medallion();
  for (const sx of [-1, 1]) {
    flower(sx * 0.5, 1.565, 0.1);
    flower(sx * 0.5, 1.22, 0.095);
  }
}
