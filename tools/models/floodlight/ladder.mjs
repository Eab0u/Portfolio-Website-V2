// The ladder: a wide garnet stripe painted up the mast's right (+x) face, with a chunky garnet ladder
// standing proud of it (two rails on sun stand-offs, a rung every 9 cm) from the plinth to the head,
// and a slim light-blue safety-cage hoop round every third rung on the upper ladder.
import { GARNET, GARNET_DEEP, SUN_DEEP, BLUE_LIGHT } from "./palette.mjs";
import { garnet, sunny, blue, V, extrude, rect, MAST, hw } from "./shared.mjs";

const Y0 = MAST.y0 + 0.1, Y1 = MAST.y1 - 0.02, OFF = 0.055, HALF = 0.055;
const at = (y, d, z) => V(hw(y) + d, y, z);

function stripe() {
  const W = 0.058, n = 8, out = V(1, 0, 0);
  for (let i = 0; i < n; i++) {
    const ya = Y0 + ((Y1 - Y0) * i) / n, yb = Y0 + ((Y1 - Y0) * (i + 1)) / n;
    const a = at(ya, 0.003, -W), b = at(ya, 0.003, W), c = at(yb, 0.003, W), d = at(yb, 0.003, -W);
    garnet.lit(a, b, c, GARNET_DEEP, out); garnet.lit(a, c, d, GARNET_DEEP, out);
  }
}

// A cage hoop: a five-point bow from one rail out around the front of the ladder to the other rail.
function hoop(y) {
  const pts = [at(y, OFF, -HALF), at(y, OFF + 0.06, -HALF - 0.02), at(y, OFF + 0.1, 0), at(y, OFF + 0.06, HALF + 0.02), at(y, OFF, HALF)];
  for (let i = 0; i < pts.length - 1; i++) extrude(blue, pts[i], pts[i + 1], rect(0.01, 0.01), BLUE_LIGHT, { side: V(0, 1, 0) });
}

export function buildLadder() {
  stripe();
  for (const z of [-HALF, HALF]) {
    extrude(garnet, at(Y0 - 0.06, OFF, z), at(Y1 + 0.06, OFF, z), rect(0.026, 0.026), GARNET, { side: V(1, 0, 0) });
    for (const y of [Y0, Y0 + 0.55, Y0 + 1.1, Y1]) extrude(sunny, at(y, 0, z), at(y, OFF - 0.01, z), rect(0.016, 0.016), SUN_DEEP, { caps: "b" });
  }
  let k = 0;
  for (let y = Y0; y <= Y1; y += 0.09, k++) {
    extrude(garnet, at(y, OFF, -HALF), at(y, OFF, HALF), rect(0.018, 0.018), GARNET, { caps: false });
    if (k % 3 === 2 && y > 0.75 && y < 1.75) hoop(y);
  }
}
