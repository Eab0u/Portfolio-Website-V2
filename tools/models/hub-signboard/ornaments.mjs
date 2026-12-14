// Carved ornaments: a scalloped sunburst crest on the arch with carved rays and a sun-yellow gem,
// and two rounded corbels under the board ends, each with a carved inner ring and a sun bead.
import { SUN, BAND_CREAM, POST_FOOT, CAP, BAND_MINT } from "./palette.mjs";
import { wood, sunny, cream, mint, iron, V, ball, POST_X, POST_W, B, T, A } from "./shared.mjs";
import { slab, strip, arc, face } from "../lib/plate.mjs";
import { stud } from "./board.mjs";

function crest() {
  const cy = T + A - 0.05, R = 0.25, N = 10;
  // Scalloped half disc: lobe tips at R, notches at 0.84 R, closed along its base.
  const P = Array.from({ length: N + 1 }, (_, i) => {
    const a = (i / N) * Math.PI, r = i % 2 ? R * 0.84 : R;
    return [Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  // Rays alternate two wood values, like carved grooves fanning from the gem.
  slab(wood, P, -0.035, 0.035, POST_FOOT, 0.012, 0, { c: [0, cy + 0.02], facePick: (i) => (Math.floor((i + 1) / 2) % 2 ? POST_FOOT : CAP) });
  ball(sunny, V(0, cy + 0.04, 0.05), 0.06, SUN, 0.95);
  ball(sunny, V(0, cy + 0.035, -0.045), 0.04, SUN, 0.95);
}

function corbel(sx) {
  const x0 = sx * (POST_X - POST_W / 2), L = 0.24;
  // Quarter disc hung from the board bottom against the post, closed by the two straight edges.
  const a0 = sx > 0 ? Math.PI : 0, a1 = sx > 0 ? 1.5 * Math.PI : -0.5 * Math.PI;
  const P = [[x0, B], ...arc(x0, B, L, a0, a1, 6)];
  slab(wood, P, -0.032, 0.032, POST_FOOT, 0.01, 0, { c: [x0 - sx * 0.07, B - 0.07] });
  // A carved groove arc a little inside the rim, then a sun bead near the corner.
  const g0 = arc(x0, B, L * 0.76, a0, a1, 6), g1 = arc(x0, B, L * 0.64, a0, a1, 6);
  strip(cream, g0, 0.035, g1, 0.035, BAND_CREAM, 1);
  strip(cream, g0, -0.035, g1, -0.035, BAND_CREAM, -1);
  stud(x0 - sx * 0.07, B - 0.07, 0.032, 0.02, 1);
  stud(x0 - sx * 0.07, B - 0.07, -0.032, 0.02, -1);
}

// A mint pennant hanging under the lantern arm, between the post and the lantern.
function pennant() {
  const x = 1.2, y = 1.9, z = 0.0;
  face(mint, [[x - 0.07, y - 0.02], [x + 0.07, y - 0.02], [x, y - 0.24]], z + 0.006, BAND_MINT, 1, [x, y - 0.09]);
  face(mint, [[x - 0.07, y - 0.02], [x + 0.07, y - 0.02], [x, y - 0.24]], z - 0.006, BAND_MINT, -1, [x, y - 0.09]);
  face(sunny, [[x - 0.035, y - 0.07], [x + 0.035, y - 0.07], [x, y - 0.15]], z + 0.009, SUN, 1, [x, y - 0.095]);
}

export function buildOrnaments() {
  pennant();
  crest();
  corbel(-1);
  corbel(1);
}
