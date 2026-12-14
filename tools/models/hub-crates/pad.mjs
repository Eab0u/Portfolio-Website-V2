// The pressure pad in front of the cluster: a bevelled violet stone hexagon ring (not glowing) around a
// raised glowing hex plate (mesh "pad"): a light mint rim, a mint ring, a mint star, and a hot sun hexagon
// as a child mesh of "pad" (so it moves with it) with its own sun glow.
import { VIOLET, PAD_MINT, PAD_SUN, PAD_RIM, PAD_WHITE, SUN } from "./palette.mjs";
import { stone, pad, padCore, sunny, V, band, fan, ringAround, PAD } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";

const HEX = Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * Math.PI * 2), Math.sin((i / 6) * Math.PI * 2)]);
const UPV = V(0, 1, 0);

export function buildPad() {
  const { x, z, r } = PAD, ring = (y, s) => ringAround(V(x, y, z), UPV, s, 6, 0);
  stack(stone, x, z, [[0, r * 1.18], [0.05, r * 1.18], [0.07, r * 1.1], [0.07, r * 0.96], [0.04, r * 0.94]], HEX, () => VIOLET, false);
  // Glowing plate: walls, a rim bevel, then concentric flat rings and a star at the center.
  band(pad, ring(0.04, r * 0.93), ring(0.09, r * 0.93), PAD_MINT, (p) => V(p.x - x, 0, p.z - z));
  band(pad, ring(0.09, r * 0.93), ring(0.105, r * 0.86), PAD_RIM, (p) => V(p.x - x, 1, p.z - z));
  band(pad, ring(0.105, r * 0.86), ring(0.105, r * 0.62), PAD_MINT, () => UPV);
  band(pad, ring(0.105, r * 0.62), ring(0.112, r * 0.58), PAD_RIM, () => UPV);
  band(padCore, ring(0.112, r * 0.58), ring(0.112, r * 0.3), PAD_SUN, () => UPV);
  const star = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, s = i % 2 ? 0.13 : 0.26; return V(x + Math.cos(a) * r * s, 0.116, z + Math.sin(a) * r * s); });
  fan(padCore, ring(0.112, r * 0.3), V(x, 0.112, z), PAD_SUN, () => UPV);
  band(pad, ring(0.115, r * 0.46), ring(0.115, r * 0.41), PAD_WHITE, () => UPV);
  fan(pad, star, V(x, 0.118, z), PAD_MINT, () => UPV);
  // Six sun studs on the stone ring corners.
  ring(0.075, r * 1.06).forEach((p) => fan(sunny, ringAround(p, UPV, 0.035, 5), p.clone().add(V(0, 0.03, 0)), SUN, () => UPV));
}
