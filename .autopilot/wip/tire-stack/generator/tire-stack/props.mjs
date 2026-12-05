// Ground dressing: one small sun-yellow cone with a cream band and a square foot on the grass,
// closing the end of the barrier row.
import { SUN, CREAM } from "./palette.mjs";
import { sunny, cream, band, fan, extrude, chamfer, V, BASE, CONE } from "./shared.mjs";

function cone() {
  const { x, z } = CONE, y = BASE.y;
  extrude(sunny, V(x, y, z), V(x, y + 0.03, z), chamfer(0.22, 0.22, 0.03), SUN, { side: V(1, 0, 0) });
  const r = (rad, yy) => Array.from({ length: 8 }, (_, i) => V(x + Math.cos((i / 8) * Math.PI * 2) * rad, yy, z + Math.sin((i / 8) * Math.PI * 2) * rad));
  const out = (p) => V(p.x - x, 0.3, p.z - z);
  const R = [r(0.08, y + 0.03), r(0.06, y + 0.1), r(0.05, y + 0.14), r(0.022, y + 0.25)];
  band(sunny, R[0], R[1], SUN, out);
  band(cream, R[1], R[2], CREAM, out);
  band(sunny, R[2], R[3], SUN, out);
  fan(sunny, R[3], V(x, y + 0.262, z), SUN, out);
}

export function buildProps() { cone(); }
