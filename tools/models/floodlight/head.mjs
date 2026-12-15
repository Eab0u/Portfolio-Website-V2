// The lamp head: a night deck with a sun front edge and a small sun back rail on the mast top, and
// above it a thick chamfered violet frame tilted a little down toward +z, with sun side bands and a
// violet-deep top band, holding six deep lamps (3 x 2, see lamps.mjs). Sun rivets at the frame corners;
// behind, violet-deep ribs with sun caps, a night ballast box with a coral service hatch (sun handle) and
// light-blue vent grilles on its sides, two struts down to the mast and a sun beacon on top.
import { BLUE_LIGHT, VIOLET, VIOLET_DEEP, NIGHT, SUN, SUN_DEEP, CORAL } from "./palette.mjs";
import { blue, violet, night, sunny, coral, lampIce, lampCream, lampSun, turned, headMatrix, V, ball, extrude, chamfer, HEAD } from "./shared.mjs";
import { slab, brick } from "../lib/plate.mjs";
import { lamp } from "./lamps.mjs";

const ZB = -0.05; // back face of the frame

function deck() {
  brick(night, V(0, 1.94, 0.02), V(0.4, 0, 0), V(0, 0.022, 0), V(0, 0, 0.12), NIGHT);
  brick(sunny, V(0, 1.94, 0.146), V(0.405, 0, 0), V(0, 0.014, 0), V(0, 0, 0.007), SUN_DEEP);
  for (const x of [-0.37, 0.37]) extrude(sunny, V(x, 1.96, -0.1), V(x, 2.08, -0.1), chamfer(0.022, 0.022, 0.006), SUN, { caps: false });
  extrude(sunny, V(-0.39, 2.08, -0.1), V(0.39, 2.08, -0.1), chamfer(0.026, 0.026, 0.007), SUN);
}

function back(t, w) {
  // Violet-deep ribs with sun end caps.
  for (const y of [-0.2, 0.2]) {
    brick(t.violet, V(0, y, ZB - 0.014), V(w - 0.06, 0, 0), V(0, 0.03, 0), V(0, 0, 0.016), VIOLET_DEEP);
    for (const x of [-1, 1]) brick(t.sunny, V(x * (w - 0.05), y, ZB - 0.018), V(0.018, 0, 0), V(0, 0.036, 0), V(0, 0, 0.02), SUN);
  }
  // Ballast box: night, a coral service hatch with a sun handle, vent grilles on both sides.
  const bz = ZB - 0.05;
  brick(t.night, V(0, -0.02, bz), V(0.2, 0, 0), V(0, 0.13, 0), V(0, 0, 0.05), NIGHT);
  brick(t.coral, V(0, -0.02, bz - 0.054), V(0.13, 0, 0), V(0, 0.09, 0), V(0, 0, 0.006), CORAL);
  brick(t.sunny, V(0.07, -0.02, bz - 0.066), V(0.008, 0, 0), V(0, 0.04, 0), V(0, 0, 0.008), SUN);
  for (const s of [-1, 1]) for (const z of [-0.025, 0, 0.025]) brick(t.blue, V(s * 0.203, -0.02, bz + z), V(0.005, 0, 0), V(0, 0.09, 0), V(0, 0, 0.007), BLUE_LIGHT);
}

export function buildHead() {
  deck();
  const m = headMatrix(), pt = (x, y, z) => V(x, y, z).applyMatrix4(m);
  const t = { blue: turned(blue, m), violet: turned(violet, m), night: turned(night, m), sunny: turned(sunny, m),
    coral: turned(coral, m), ice: turned(lampIce, m), cream: turned(lampCream, m), sun: turned(lampSun, m) };
  const { w, h } = HEAD;
  slab(t.violet, chamfer(w * 2, h * 2, 0.06), ZB, 0.03, VIOLET, 0.016, 0);
  // Sun bands down both sides and a violet-deep band along the top edge.
  for (const s of [-1, 1]) brick(t.sunny, V(s * (w + 0.005), 0, -0.01), V(0.006, 0, 0), V(0, h - 0.07, 0), V(0, 0, 0.026), SUN);
  brick(t.violet, V(0, h + 0.005, -0.01), V(w - 0.07, 0, 0), V(0, 0.006, 0), V(0, 0, 0.026), VIOLET_DEEP);
  for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) lamp(t, (c - 1) * 0.31, r ? 0.125 : -0.125);
  for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) ball(t.sunny, V(x * (w - 0.035), y * (h - 0.035), 0.035), 0.017, SUN);
  back(t, w);
  for (const s of [-1, 1]) extrude(blue, V(s * 0.04, 1.62, -0.05), pt(s * 0.3, -0.12, ZB), chamfer(0.035, 0.035, 0.009), BLUE_LIGHT);
  // Beacon on top of the frame.
  extrude(night, pt(0, h, -0.01), pt(0, h + 0.05, -0.01), chamfer(0.05, 0.05, 0.012), NIGHT, { caps: "b" });
  ball(sunny, pt(0, h + 0.08, -0.01), 0.035, SUN);
}
