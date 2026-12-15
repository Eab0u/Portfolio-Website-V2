// The camera body: a chamfered violet box on a night mount plate, night side doors with sun rivets,
// a sun crank on the right, a night viewfinder with a violet eyecup out the back, a sun top button
// and a coral record lamp.
import { VIOLET, VIOLET_DEEP, NIGHT, NIGHT_DEEP, SUN, SUN_DEEP, CORAL } from "./palette.mjs";
import { violet, night, sunny, coral, V, ball, tube, turned, sideways, BODY } from "./shared.mjs";
import { slab, brick, box } from "../lib/plate.mjs";

const { x: W, y0, y1, z0, z1 } = BODY;

function shell() {
  const c = 0.06, P = [[W, y0 + c], [W - c, y0], [-W + c, y0], [-W, y0 + c], [-W, y1 - c], [-W + c, y1], [W - c, y1], [W, y1 - c]];
  slab(violet, P, z0, z1, VIOLET, 0.03, 0);
}

// A night door on side s (1 = +x, -1 = -x): a bevelled panel with a deeper inset face, a sun rivet in
// each corner and a round sun latch knob, above a sun pinstripe.
function door(s) {
  const cz = -0.07, cy = 0.92, hz = 0.17, hy = 0.11, t = 0.018, x = s * (W + t);
  const p = turned(night, sideways(s * W, cy, cz));
  slab(p, box(-hz, -hy, hz, hy), s > 0 ? 0 : -t, s > 0 ? t : 0, NIGHT, 0.012, s, { face: NIGHT_DEEP });
  for (const [dy, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) ball(sunny, V(x, cy + dy * (hy - 0.03), cz + dz * (hz - 0.03)), 0.016, SUN);
  tube(sunny, V(x, cy, cz + hz - 0.05), V(x + s * 0.025, cy, cz + hz - 0.05), 0.026, 0.02, SUN, { n: 8 });
  brick(sunny, V(s * (W + 0.004), 0.785, (z0 + z1) / 2), V(0.006 * s, 0, 0), V(0, 0.01, 0), V(0, 0, (z1 - z0) / 2 - 0.035), SUN_DEEP);
}

function crank() {
  const hub = V(W + 0.01, 0.84, 0.18), out = V(W + 0.07, 0.84, 0.18), low = V(W + 0.07, 0.75, 0.22);
  tube(sunny, hub, out, 0.035, 0.03, SUN, { n: 8 });
  tube(sunny, out, low, 0.016, 0.016, SUN_DEEP, { n: 6 });
  tube(night, low, low.clone().add(V(0.07, 0, 0)), 0.02, 0.022, NIGHT, { n: 6 });
}

function viewfinder() {
  const a = V(-W + 0.07, y1 - 0.08, z0 + 0.01), b = a.clone().add(V(0, 0, -0.1)), c = b.clone().add(V(0, 0, -0.05));
  tube(night, a, b, 0.045, 0.045, NIGHT, { n: 8 });
  tube(violet, b, c, 0.05, 0.065, VIOLET_DEEP, { n: 8 });
}

export function buildBody() {
  shell();
  brick(night, V(0, y0 - 0.02, -0.02), V(0.2, 0, 0), V(0, 0.02, 0), V(0, 0, 0.26), NIGHT);
  door(1); door(-1);
  crank();
  viewfinder();
  // A sun button and a coral record lamp on a night base near the front of the top.
  tube(night, V(-0.14, y1, 0.2), V(-0.14, y1 + 0.025, 0.2), 0.035, 0.032, NIGHT, { n: 8 });
  ball(coral, V(-0.14, y1 + 0.05, 0.2), 0.032, CORAL);
  tube(sunny, V(0.14, y1, 0.2), V(0.14, y1 + 0.035, 0.2), 0.03, 0.026, SUN, { n: 8 });
}
