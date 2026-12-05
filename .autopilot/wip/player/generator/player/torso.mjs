// Torso and arms: plain off-white shorts with a same-color waistband, a solid chunky blue shirt (flared
// hem lip, wide chest, sloped shoulders, a chest crease, no stripes or trim), round shoulder caps,
// short sleeves with plain blue cuff lips, a collar ring one shirt step darker, a sand neck, and sand arms with block elbow hinges, sun wristbands
// and fists, swinging against the legs.
import { SHIRT, HEM, YOKE, CREASE, SLEEVE, COLLAR, SHORTS, SKIN, CUFF } from "./palette.mjs";
import { shirt, pale, skin, glow, loft, tube, extrude, chamfer, ball, joint, V, Z, HIP, NECK, HEAD, ARMS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);
const axis = (t) => at(HIP, NECK, t);
const BODY = chamfer(0.5, 0.31, 0.08);

function shorts() {
  loft(pale, [axis(-0.1), axis(0.05), axis(0.2)], BODY, [1.0, 1.03, 1.0], SHORTS, { caps: "a" });
  // Same-color waistband ledge peeking under the shirt hem.
  loft(pale, [axis(0.17), axis(0.22)], BODY, [1.04, 1.04], SHORTS, { caps: false });
}

function body() {
  const T = [0.16, 0.22, 0.42, 0.72, 0.92, 1.0], S = [1.1, 1.08, 1.0, 1.14, 1.12, 0.55];
  // Solid blue; the top band (shoulder slope) takes a violet-leaning blue so it reads as a plane.
  const pick = (k, seg) => (seg === 4 ? YOKE : SHIRT);
  loft(shirt, T.map(axis), BODY, S, SHIRT, { pick, caps: false });
  // Plain blue hem lip a touch proud of the shirt, so the hem reads as a chunky edge, not a stripe.
  loft(shirt, [axis(0.12), axis(0.145)], BODY, [1.07, 1.125], HEM, { caps: "a" });
  loft(shirt, [axis(0.145), axis(0.19)], BODY, [1.125, 1.115], HEM, { caps: false });
  loft(shirt, [axis(0.19), axis(0.21)], BODY, [1.115, 1.095], HEM, { caps: false });
  crease();
  // Collar ring and neck.
  const up = V().subVectors(NECK, HIP).normalize();
  tube(shirt, NECK.clone().addScaledVector(up, -0.03), NECK.clone().addScaledVector(up, 0.035), 0.142, 0.12, COLLAR, { n: 8, k: 0 });
  tube(skin, NECK, at(NECK, HEAD, 0.6), 0.094, 0.084, SKIN, { n: 6 });
}

function arm({ sh, el, hand, f = 1 }) {
  ball(shirt, sh, 0.126, SLEEVE, 0.95);
  tube(shirt, sh, at(sh, el, 0.48), 0.11, 0.101, SLEEVE, { n: 7 });
  // Plain blue cuff lip, a touch wider than the sleeve.
  tube(shirt, at(sh, el, 0.44), at(sh, el, 0.54), 0.113, 0.11, SLEEVE, { n: 7 });
  tube(skin, at(sh, el, 0.45), el, 0.095, 0.088, SKIN, { n: 6 });
  // Elbow hinge: a bevelled block a touch wider than both segments, so the bend reads at every angle.
  joint(skin, at(sh, el, 0.88), at(el, hand, 0.16), 0.175, SKIN);
  // Forearm tapers firmly from elbow to wrist, with a sun-yellow wristband (same yellow as the sock cuffs).
  const fs = Math.min(1, f + 0.35), fr = (t) => (0.1 + (0.064 - 0.1) * (t / 0.88)) * fs;
  tube(skin, el, at(el, hand, 0.88), fr(0), fr(0.88), SKIN, { n: 6 });
  tube(glow, at(el, hand, 0.645), at(el, hand, 0.715), fr(0.645) + 0.005, fr(0.715) + 0.005, CUFF, { n: 6, caps: false });
  mitt(el, hand, f);
}

// A compact closed fist about 1.3x the wrist width: a short bevelled block, narrower at the knuckles,
// with a chamfered thumb wedge tucked along its side.
function mitt(el, hand, f) {
  const d = V().subVectors(hand, el).normalize(), top = V().crossVectors(Z, d).normalize();
  const h = hand.clone().addScaledVector(d, -0.035 * (1 - f));
  extrude(skin, h.clone().addScaledVector(d, -0.065 * f), h.clone().addScaledVector(d, -0.03 * f), chamfer(0.143 * f, 0.138 * f, 0.038 * f), SKIN, { side: Z, scaleB: 1.12 });
  extrude(skin, h.clone().addScaledVector(d, -0.035 * f), h.clone().addScaledVector(d, 0.035 * f), chamfer(0.165 * f, 0.16 * f, 0.05 * f), SKIN, { side: Z, scaleB: 0.84 });
  const t0 = h.clone().addScaledVector(top, 0.07 * f).addScaledVector(d, -0.015 * f);
  extrude(skin, t0, t0.clone().addScaledVector(d, 0.06 * f).addScaledVector(top, -0.012 * f), chamfer(0.05 * f, 0.055 * f, 0.016 * f), SKIN, { side: top, scaleB: 0.7 });
}

// A raised crease from the +z shoulder down to the sternum: a low tent whose two slopes take different
// value steps, so the chest front breaks into planes.
function crease() {
  const up = V().subVectors(NECK, HIP).normalize(), w = V().crossVectors(up, Z);
  const on = (t, z, s) => axis(t).addScaledVector(Z, z).addScaledVector(w, 0.155 * s + 0.004);
  const a = on(0.86, 0.2, 1.12), b = on(0.5, 0.0, 1.02), ridge = [a, b].map((p) => p.clone().addScaledVector(w, 0.012));
  for (const dz of [0.05, -0.05]) {
    const a2 = a.clone().addScaledVector(Z, dz).addScaledVector(up, dz * 0.5), b2 = b.clone().addScaledVector(Z, dz);
    const out = V().addScaledVector(w, 1).addScaledVector(Z, Math.sign(dz) * 1.4).addScaledVector(up, 0.6);
    shirt.lit(a2, b2, ridge[1], CREASE, out);
    shirt.lit(a2, ridge[1], ridge[0], CREASE, out);
  }
}

export function buildTorso() {
  shorts();
  body();
  arm(ARMS.right);
  arm(ARMS.left);
}
