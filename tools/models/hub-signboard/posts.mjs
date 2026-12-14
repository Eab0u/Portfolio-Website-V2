// Two square honey-wood posts with chamfered corners, carved double grooves low and high, a flared
// collar and cap at the top, and a carved finial: a wood neck, a sun-yellow faceted knob and a spike.
import { WOOD_ALT, WOOD_DEEP, SUN, CAP, POST, POST_FOOT, BAND_MINT, BAND_CORAL, BAND_CREAM } from "./palette.mjs";
import { wood, sunny, paint, cream, mint, shaft, V, ball, fan, ringAround, chamfer, POST_X, POST_W, POST_TOP } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";

const PROF = chamfer(POST_W, POST_W, 0.038);
const G = 0.84; // groove depth (profile scale)
// [y, scale] rows: shaft, a carved double groove, shaft, a groove under the collar, collar, cap.
// A wide bevelled plum foot collar, the plum foot, painted coral, cream and mint bands, the light shaft,
// a carved groove and the flared collar and cap at the top.
// Foot rows (plum) and top rows (groove, honey collar, plum cap); the shaft between them is its own mesh.
const FOOT = [[0, 1.42], [0.07, 1.42], [0.11, 1.12], [0.4, 1.12], [0.4, 1.0]];
const TOP = [[1.8, 1.0], [1.8, G], [1.84, G], [1.84, 1.2], [1.9, 1.2], [1.93, 1.12], [1.97, 1.12], [POST_TOP, 1.0]];
const TOP_SETS = [WOOD_DEEP, WOOD_DEEP, WOOD_DEEP, CAP, CAP, POST_FOOT, POST_FOOT];
// Painted bands, proud of the shaft with bevelled edges: coral and cream over the foot, mint up high.
const bandRing = (soup, x, y0, y1, set) => stack(soup, x, 0, [[y0, 1.0], [y0 + 0.012, 1.13], [y1 - 0.012, 1.13], [y1, 1.0]], PROF, () => set, false);

function finial(x) {
  // Neck: a short narrowing stack, then the knob and a spike.
  stack(wood, x, 0, [[POST_TOP, 0.62], [POST_TOP + 0.07, 0.45]], PROF, () => POST_FOOT, false);
  ball(sunny, V(x, POST_TOP + 0.135, 0), 0.075, SUN, 1.05);
  const ring = ringAround(V(x, POST_TOP + 0.19, 0), V(0, 1, 0), 0.03, 5, 0.5);
  fan(sunny, ring, V(x, POST_TOP + 0.3, 0), SUN, (p) => V(p.x - x, 0.15, p.z));
}

export function buildPosts() {
  for (const sx of [-1, 1]) {
    const x = sx * POST_X;
    stack(wood, x, 0, FOOT, PROF, () => POST_FOOT, false);
    stack(shaft, x, 0, [[0.4, 1.0], [1.8, 1.0]], PROF, () => POST, false);
    stack(wood, x, 0, TOP, PROF, (i) => TOP_SETS[i], true);
    bandRing(paint, x, 0.42, 0.51, BAND_CORAL);
    bandRing(cream, x, 0.52, 0.6, BAND_CREAM);
    bandRing(mint, x, 1.6, 1.7, BAND_MINT);
    finial(x);
  }
}
