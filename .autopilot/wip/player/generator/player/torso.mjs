// Torso and arms: plain off-white shorts with a same-color waistband, a solid chunky blue shirt (flared plain
// hem lip, a pale-blue shoulder yoke, lighter chest and upper back panels, no stripes or trim bands), round shoulder
// caps, short plain sleeves, a blue collar ring, a sand neck, and sand arms with block elbow hinges and faceted fists.
import { SHIRT, HEM, CHEST, SIDE, YOKE, SLEEVE, DEEP, SHORTS, WAIST, SKIN } from "./palette.mjs";
import { shirt, pale, skin, loft, tube, extrude, chamfer, ball, joint, V, Z, HIP, NECK, HEAD, ARMS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);
const axis = (t) => at(HIP, NECK, t);
const BODY = chamfer(0.5, 0.31, 0.08);

function shorts() {
  // Ends inside the shirt (no waistband ledge, so nothing pokes through the hem).
  loft(pale, [axis(-0.1), axis(0.05), axis(0.19)], BODY, [1.0, 1.03, 1.0], SHORTS, { caps: "a" });
  // A thin brighter cream waistband line showing just under the shirt hem.
  loft(pale, [axis(0.1), axis(0.135)], BODY, [1.06, 1.06], WAIST, { caps: false });
}

function body() {
  const T = [0.16, 0.22, 0.42, 0.72, 0.92, 1.0], S = [1.1, 1.03, 0.94, 1.23, 1.21, 0.58];
  // Tapered at the waist, wide at the shoulders. The shoulder slope takes the pale yoke, the front of the
  // chest and upper back a lighter ice-blue panel, the lower flanks a deeper side panel (profile faces: 1 front, 3 and 7 sides).
  const pick = (k, seg) => (seg === 4 ? YOKE : (k === 1 && (seg === 2 || seg === 3)) || (k === 5 && seg === 3) ? CHEST : (k === 3 || k === 7) && seg < 3 ? SIDE : SHIRT);
  loft(shirt, T.map(axis), BODY, S, SHIRT, { pick, caps: false });
  // One flat, even hem band a touch proud of the shirt: straight sides, a flat bottom cap.
  loft(shirt, [axis(0.13), axis(0.2)], BODY, [1.12, 1.12], HEM, { caps: "a" });
  // Deeper electric-blue collar ring (no trim band) and neck.
  const up = V().subVectors(NECK, HIP).normalize();
  tube(shirt, NECK.clone().addScaledVector(up, -0.03), NECK.clone().addScaledVector(up, 0.035), 0.142, 0.12, DEEP, { n: 8, k: 0 });
  tube(skin, NECK, at(NECK, HEAD, 0.6), 0.094, 0.084, SKIN, { n: 6 });
}

function arm({ sh, el, hand, f = 1 }) {
  ball(shirt, sh, 0.126, SLEEVE, 0.95);
  tube(shirt, sh, at(sh, el, 0.42), 0.11, 0.103, SLEEVE, { n: 7 });
  // A single chamfered cuff in the deeper electric blue closing the sleeve.
  extrude(shirt, at(sh, el, 0.4), at(sh, el, 0.5), chamfer(0.23, 0.23, 0.06), DEEP, { side: Z, scaleB: 0.94 });
  tube(skin, at(sh, el, 0.45), el, 0.095, 0.088, SKIN, { n: 6 });
  // Elbow hinge: a bevelled block a touch wider than both segments, so the bend reads at every angle.
  joint(skin, at(sh, el, 0.88), at(el, hand, 0.16), 0.175, SKIN);
  // Forearm tapers firmly from elbow to wrist, plain sand, no bands.
  const fs = Math.min(1, f + 0.35), fr = (t) => (0.1 + (0.064 - 0.1) * (t / 0.88)) * fs;
  tube(skin, el, at(el, hand, 0.88), fr(0), fr(0.88), SKIN, { n: 6 });
  mitt(el, hand, f);
}

// A faceted fist about 1.6x the wrist width: a slightly tall icosahedron with a smaller thumb
// knob on its top side, so the hand reads as a round knuckled fist, not a mitt.
function mitt(el, hand, f) {
  const d = V().subVectors(hand, el).normalize(), top = V().crossVectors(Z, d).normalize();
  const r = 0.064 * Math.min(1, f + 0.35) * 1.5, c = hand.clone().addScaledVector(d, -0.01);
  ball(skin, c, r, SKIN, 1.12);
  ball(skin, c.clone().addScaledVector(top, r * 0.78).addScaledVector(d, r * 0.15).addScaledVector(Z, r * 0.3), r * 0.42, SKIN, 1.2);
}

export function buildTorso() {
  shorts();
  body();
  arm(ARMS.right);
  arm(ARMS.left);
}
