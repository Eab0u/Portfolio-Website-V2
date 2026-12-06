// Legs in a running stride: plain ice-tinted off-white shorts legs with a fold facet, tapered six-sided sand
// thighs and shins with bevelled block knees and thick wedge calves, solid coral socks with a sun cuff, and chunky violet
// wedge boots with a heel collar, a lighter violet toe cap and a darker violet tread.
import { SHORTS, OPENING, SKIN, SOCK, CUFF, BOOT, BOOT_TOE, TREAD, TREAD_EDGE, LACE } from "./palette.mjs";
import { pale, skin, sock, dark, glow, mint, sole, tube, extrude, chamfer, joint, V, Z, LEGS } from "./shared.mjs";
import { ringAround } from "../lib/shapes.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);

// One wedge boot scaled by k: a chamfered violet block slimmer at the toe, a lighter toe cap, an ankle
// collar, and a darker violet tread tucked flush under the body (no rim, no plate). The raised back boot
// uses a smaller k so, nearer the camera, it reads the same size as the planted one.
function boot(ankle, toe, k) {
  const f = V().subVectors(toe, ankle).normalize(), down = V().crossVectors(f, Z).normalize();
  const heel = ankle.clone().addScaledVector(f, -0.075 * k).addScaledVector(down, 0.02);
  const tip = toe.clone().addScaledVector(f, 0.015).addScaledVector(down, 0.02);
  // Bevelled heel, a body that narrows forward, and a toe cap that tapers hard to a rounded wedge.
  extrude(dark, heel, at(heel, tip, 0.14), chamfer(0.15 * k, 0.12 * k, 0.04 * k), BOOT, { side: Z, caps: "a", scaleB: 1.13 });
  const body = extrude(dark, at(heel, tip, 0.14), at(heel, tip, 0.6), chamfer(0.17 * k, 0.136 * k, 0.05 * k), BOOT, { side: Z, caps: false, scaleB: 0.92 });
  extrude(dark, at(heel, tip, 0.6), tip, chamfer(0.156 * k, 0.125 * k, 0.05 * k), BOOT_TOE, { side: Z, caps: "b", scaleB: 0.55 });
  tube(dark, ankle.clone().addScaledVector(down, -0.02), ankle.clone().addScaledVector(down, -0.075), 0.1 * k, 0.096 * k, BOOT, { n: 7 });
  // Sole: a pale sand slab just inside the body outline, proud of its underside.
  const s0 = heel.clone().addScaledVector(down, 0.07 * k).addScaledVector(f, 0.01), s1 = tip.clone().addScaledVector(down, 0.052 * k).addScaledVector(f, -0.01);
  extrude(sole, s0.clone().addScaledVector(down, 0.012), s1.clone().addScaledVector(down, 0.012), chamfer(0.15 * k, 0.034, 0.008), TREAD_EDGE,
    { side: k < 1 ? Z.clone().applyAxisAngle(f, 0.21) : Z, scaleB: 0.8, pick: (i) => (i === 1 || i === 5 ? TREAD : TREAD_EDGE) });
  // Thin mint side seam along both flanks of the boot, from the heel to the toe cap.
  for (const sd of [1, -1]) {
    const seam = (t) => at(heel, tip, t).addScaledVector(Z, sd * (0.085 * k + 0.003)).addScaledVector(down, 0.01);
    extrude(mint, seam(0.06), seam(0.6), chamfer(0.01, 0.026 * k, 0.003), LACE, { side: Z });
  }
  return body;
}

// A fold facet: a low three-sided pyramid on the outer front of the shorts leg, so the shorts carry a
// crease whose turned-away faces take the soft blue-violet shade step.
function fold(hip, knee, fwd = 1.3, t = 0.2, r = 0.075, set = SHORTS) {
  const ax = V().subVectors(knee, hip).normalize(), side = Z.clone().multiplyScalar(Math.sign(hip.z));
  const n = side.addScaledVector(V(1, 0, 0), fwd).projectOnPlane(ax).normalize();
  const c = at(hip, knee, t).addScaledVector(n, 0.147), apex = c.clone().addScaledVector(n, 0.04);
  const tri = ringAround(c, n, r, 3, 0.1);
  tri.forEach((p, i) => pale.lit(p, tri[(i + 1) % 3], apex, set, V().subVectors(p, c).addScaledVector(n, 0.5)));
}

function leg({ hip, knee, ankle, toe, k }) {
  // Plain shorts leg with two fold facets; the last stretch is the lilac-to-coral leg opening, one
  // continuous surface with the leg (no proud rim), with a small coral notch pyramid on its outer side.
  tube(pale, at(hip, knee, -0.08), at(hip, knee, 0.36), 0.165, 0.1608, SHORTS, { n: 8, caps: "a" });
  tube(pale, at(hip, knee, 0.36), at(hip, knee, 0.44), 0.1608, 0.1598, OPENING, { n: 8, caps: "b" });
  fold(hip, knee, 0, 0.405, 0.032, OPENING);
  fold(hip, knee);
  fold(hip, knee, 0, 0.3, 0.06);
  // Thigh tapers from a thick hip to about 70 percent at the knee, which is a bevelled block.
  tube(skin, at(hip, knee, 0.36), knee, 0.122, 0.092, SKIN, { n: 6 });
  joint(skin, at(hip, knee, 0.9), at(knee, ankle, 0.12), 0.17, SKIN);
  // Calf: a tapered wedge, deeper front to back than side to side.
  extrude(skin, knee, at(knee, ankle, 0.46), chamfer(0.2, 0.27, 0.06), SKIN, { side: Z, scaleB: 0.46 });
  // Bare sand shin below the calf, then a short solid coral sock to the boot, tapering to the ankle.
  tube(skin, at(knee, ankle, 0.4), at(knee, ankle, 0.62), 0.094, 0.088, SKIN, { n: 6 });
  tube(sock, at(knee, ankle, 0.59), ankle, 0.106, 0.097, SOCK, { n: 7 });
  // Tertiary touch: a sun-yellow turned-down cuff at the top of the sock.
  tube(glow, at(knee, ankle, 0.56), at(knee, ankle, 0.64), 0.118, 0.114, CUFF, { n: 7 });
  boot(ankle, toe, k);
}

// The raised trailing boot (k < 1) tilts its sole slab about 12 degrees so it is not a level box.
export function buildLegs() {
  leg(LEGS.left);
  leg(LEGS.right);
}
