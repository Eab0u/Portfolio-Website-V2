// The tripod: a night hub under the camera, three splayed legs (chamfered violet upper section, sun
// clamp collar, thin night lower section, night foot), a short night center column with a sun cap and
// a night pan handle with a sun grip out the back right.
import { VIOLET, NIGHT, SUN, SUN_DEEP } from "./palette.mjs";
import { violet, night, sunny, V, extrude, chamfer, tube, HUB_Y } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";
import { circle } from "../lib/extrude.mjs";

const HEX = circle(1, 6), OCT = circle(1, 8);

function leg(a) {
  const d = V(Math.sin(a), 0, Math.cos(a)), top = d.clone().multiplyScalar(0.08).setY(HUB_Y - 0.02);
  const foot = d.clone().multiplyScalar(0.38).setY(0.05), knee = top.clone().lerp(foot, 0.5);
  extrude(violet, top, knee, chamfer(0.08, 0.08, 0.02), VIOLET, { side: d });
  const c0 = top.clone().lerp(foot, 0.47), c1 = top.clone().lerp(foot, 0.55);
  extrude(sunny, c0, c1, chamfer(0.1, 0.1, 0.024), SUN, { side: d });
  tube(night, c1, foot, 0.032, 0.028, NIGHT, { n: 6 });
  stack(night, foot.x, foot.z, [[0, 0.05], [0.03, 0.055], [0.06, 0.04]], HEX, () => NIGHT, true);
}

export function buildTripod() {
  stack(night, 0, 0, [[HUB_Y - 0.08, 0.06], [HUB_Y - 0.04, 0.11], [HUB_Y + 0.05, 0.11], [HUB_Y + 0.1, 0.09], [0.68, 0.09]], OCT, () => NIGHT, true);
  stack(sunny, 0, 0, [[HUB_Y + 0.0, 0.118], [HUB_Y + 0.02, 0.122], [HUB_Y + 0.04, 0.118]], OCT, () => SUN, false);
  for (const a of [Math.PI, Math.PI / 3, -Math.PI / 3]) leg(a);
  tube(night, V(0, HUB_Y - 0.08, 0), V(0, 0.3, 0), 0.03, 0.028, NIGHT, { n: 6 });
  tube(sunny, V(0, 0.31, 0), V(0, 0.27, 0), 0.04, 0.03, SUN_DEEP, { n: 6 });
  const h0 = V(0.06, HUB_Y + 0.03, -0.06), h1 = V(0.26, HUB_Y - 0.03, -0.36), h2 = V(0.33, HUB_Y - 0.05, -0.46);
  tube(night, h0, h1, 0.02, 0.018, NIGHT, { n: 6 });
  tube(sunny, h1, h2, 0.03, 0.026, SUN, { n: 6 });
}
