// Legs in a running stride: plain ice-tinted off-white shorts legs with a fold facet, tapered six-sided sand
// thighs and shins with bevelled block knees and thick wedge calves, solid coral socks with a sun cuff, and chunky violet
// wedge boots with a heel collar, a lighter violet toe cap and a darker violet tread.
import { SHORTS, SKIN, SOCK, CUFF, BOOT, BOOT_TOE, TREAD, LACE } from "./palette.mjs";
import { pale, skin, sock, dark, glow, mint, tube, extrude, chamfer, joint, V, Z, LEGS } from "./shared.mjs";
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
  // Tread: a thin darker violet block just inside the body outline, flush with its underside.
  const s0 = heel.clone().addScaledVector(down, 0.07 * k).addScaledVector(f, 0.01), s1 = tip.clone().addScaledVector(down, 0.052 * k).addScaledVector(f, -0.01);
  extrude(dark, s0, s1, chamfer(0.16 * k, 0.016, 0.005), TREAD, { side: Z, scaleB: 0.78 });
  // Thin mint side seam along both flanks of the boot, from the heel to the toe cap.
  for (const sd of [1, -1]) {
    const seam = (t) => at(heel, tip, t).addScaledVector(Z, sd * (0.085 * k + 0.003)).addScaledVector(down, 0.01);
    extrude(mint, seam(0.06), seam(0.6), chamfer(0.01, 0.026 * k, 0.003), LACE, { side: Z });
  }
  return body;
}

// A fold facet: a low three-sided pyramid on the outer front of the shorts leg, so the shorts carry a
// crease whose turned-away faces take the soft blue-violet shade step.
function fold(hip, knee) {
  const ax = V().subVectors(knee, hip).normalize(), side = Z.clone().multiplyScalar(Math.sign(hip.z));
  const n = side.addScaledVector(V(1, 0, 0), 1.3).projectOnPlane(ax).normalize();
  const c = at(hip, knee, 0.2).addScaledVector(n, 0.142), apex = c.clone().addScaledVector(n, 0.04);
  const tri = ringAround(c, n, 0.075, 3, 0.1);
  tri.forEach((p, i) => pale.lit(p, tri[(i + 1) % 3], apex, SHORTS, V().subVectors(p, c).addScaledVector(n, 0.5)));
}

function leg({ hip, knee, ankle, toe, k }) {
  // Plain shorts leg with a fold facet (no hem rim).
  const hem = at(hip, knee, 0.42);
  tube(pale, at(hip, knee, -0.08), hem, 0.165, 0.16, SHORTS, { n: 8 });
  fold(hip, knee);
  // Thigh tapers from a thick hip to about 70 percent at the knee, which is a bevelled block.
  tube(skin, at(hip, knee, 0.36), knee, 0.122, 0.092, SKIN, { n: 6 });
  joint(skin, at(hip, knee, 0.9), at(knee, ankle, 0.12), 0.17, SKIN);
  // Calf: a tapered wedge, deeper front to back than side to side.
  extrude(skin, knee, at(knee, ankle, 0.46), chamfer(0.2, 0.27, 0.06), SKIN, { side: Z, scaleB: 0.46 });
  // Solid coral sock from mid shin to the boot, tapering to the ankle.
  tube(sock, at(knee, ankle, 0.42), ankle, 0.112, 0.097, SOCK, { n: 7 });
  // Tertiary touch: a sun-yellow turned-down cuff at the top of the sock.
  tube(glow, at(knee, ankle, 0.39), at(knee, ankle, 0.47), 0.124, 0.12, CUFF, { n: 7 });
  boot(ankle, toe, k);
}

export function buildLegs() {
  leg(LEGS.left);
  leg(LEGS.right);
}
