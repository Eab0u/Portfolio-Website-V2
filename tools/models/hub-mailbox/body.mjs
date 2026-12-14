// The box: a classic round-top electric blue mailbox, bevelled at both ends, with deep blue bands and
// rivets, a raised lighter panel with an envelope decal on each side, an ice-blue front door with sun
// hinges and knob, a navy mail slot above it and a sun emblem on the front arch.
import { BLUE, BLUE_DEEP, BLUE_LIGHT, SLOT, SUN, ICE, CORAL, WHITE, MINTRIM } from "./palette.mjs";
import { blue, sunny, cream, bird, ice, V, ball, fan, BOX } from "./shared.mjs";
import { slab, plate, inset, face, box, brick, ngon, arc } from "../lib/plate.mjs";

const { w, y0, y1, z0, z1 } = BOX;
export const SHAPE = [[-w, y0], [w, y0], ...arc(0, y1, w, 0, Math.PI, 8)];

// A side envelope decal on a raised lighter panel: body color, flap triangle in a contrast color.
function sideIcon(sx, body, flapSoup, flapSet, soup) {
  const x = sx * w, zc = -0.01, yc = 1.13;
  brick(blue, V(x, yc, zc), V(0.012, 0, 0), V(0, 0.12, 0), V(0, 0, 0.22), BLUE_LIGHT);
  brick(soup, V(x + sx * 0.014, yc, zc), V(0.004, 0, 0), V(0, 0.075, 0), V(0, 0, 0.12), body);
  const fx = x + sx * 0.02;
  fan(flapSoup, [V(fx, yc + 0.07, zc - 0.115), V(fx, yc + 0.07, zc + 0.115), V(fx, yc - 0.02, zc)], V(fx, yc + 0.035, zc), flapSet, () => V(sx, 0, 0));
}

export function buildBody() {
  slab(blue, SHAPE, z0, z1, BLUE, 0.03, 0);
  const band = inset(SHAPE, -0.02);
  for (const z of [z0 + 0.08, z1 - 0.1]) {
    plate(blue, band, z, z + 0.05, BLUE_DEEP);
    for (const [x, y] of [[-w - 0.02, 1.04], [-w - 0.02, 1.24], [w + 0.02, 1.04], [w + 0.02, 1.24]]) ball(sunny, V(x, y, z + 0.025), 0.02, SUN);
  }
  // Mint trim stripes low on both sides and across the back.
  for (const sx of [-1, 1]) brick(ice, V(sx * (w + 0.006), y0 + 0.05, (z0 + z1) / 2), V(0.008, 0, 0), V(0, 0.018, 0), V(0, 0, (z1 - z0) / 2 - 0.04), MINTRIM);
  brick(ice, V(0, y0 + 0.05, z0 - 0.006), V(w - 0.04, 0, 0), V(0, 0.018, 0), V(0, 0, 0.008), MINTRIM);
  // A short dark lip over the mail slot and a deep hinge line down the door's left edge.
  brick(blue, V(0, 1.345, z1 + 0.035), V(0.17, 0, 0), V(0, 0.012, 0), V(0, 0, 0.035), BLUE_DEEP);
  brick(blue, V(-0.165, 1.12, z1 + 0.033), V(0.008, 0, 0), V(0, 0.115, 0), V(0, 0, 0.006), SLOT);
  sideIcon(-1, ICE, blue, BLUE_DEEP, ice);
  sideIcon(1, CORAL, cream, WHITE, bird);
  // Door, hinges, knob, the slot over the door and a sun emblem on the front arch.
  slab(blue, box(-0.19, 1.0, 0.19, 1.24), z1, z1 + 0.03, BLUE_LIGHT, 0.014, 1);
  face(blue, box(-0.14, 1.045, 0.14, 1.195), z1 + 0.032, BLUE, 1);
  for (const y of [1.04, 1.2]) brick(sunny, V(-0.195, y, z1 + 0.03), V(0.02, 0, 0), V(0, 0.032, 0), V(0, 0, 0.02), SUN);
  brick(sunny, V(0.135, 1.12, z1 + 0.05), V(0.018, 0, 0), V(0, 0.05, 0), V(0, 0, 0.02), SUN);
  ball(sunny, V(0.135, 1.12, z1 + 0.08), 0.036, SUN);
  slab(blue, box(-0.16, 1.27, 0.16, 1.33), z1, z1 + 0.022, BLUE_DEEP, 0.008, 1, { face: SLOT });
  const st = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, r = i % 2 ? 0.035 : 0.06; return [Math.cos(a) * r, 1.44 + Math.sin(a) * r]; });
  face(sunny, st, z1 + 0.005, SUN, 1, [0, 1.44]);
  // Back: a raised lighter panel in the arch outline with a big sun star and four rivets.
  const back = inset(SHAPE, 0.06);
  slab(blue, back, z0 - 0.02, z0, BLUE_LIGHT, 0.01, -1);
  face(sunny, st.map(([x, y]) => [x * 1.6, 1.2 + (y - 1.44) * 1.6]), z0 - 0.024, SUN, -1, [0, 1.2]);
  for (const [x, y] of [[-0.15, 1.04], [0.15, 1.04], [-0.15, 1.36], [0.15, 1.36]]) ball(sunny, V(x, y, z0 - 0.025), 0.018, SUN);
}
