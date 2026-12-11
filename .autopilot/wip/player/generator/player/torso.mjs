// Torso and arms: plain off-white shorts with a same-color waistband, a solid chunky blue shirt (flared plain
// hem lip, a pale-blue shoulder yoke, lighter chest and upper back panels, no stripes or trim bands), round shoulder
// caps, short plain sleeves, a blue collar ring, a sand neck, and sand arms with block elbow hinges and faceted fists.
import { SHIRT, HEM, SIDE, TORSO, SLEEVE, DEEP, SHORTS, WAIST, SKIN, CUFF } from "./palette.mjs";
import { shirt, pale, skin, glow, loft, tube, extrude, chamfer, ball, V, Z, HIP, NECK, HEAD, ARMS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);
const axis = (t) => at(HIP, NECK, t);
const BODY = chamfer(0.5, 0.31, 0.08);

function shorts() {
  // Ends inside the shirt (no waistband ledge, so nothing pokes through the hem).
  loft(pale, [axis(-0.14), axis(0.05), axis(0.19)], BODY, [1.12, 1.15, 1.0], SHORTS, { caps: "a" });
  // A thin brighter cream waistband line showing just under the shirt hem.
  loft(pale, [axis(0.1), axis(0.135)], BODY, [1.13, 1.13], WAIST, { caps: false });
}

function body() {
  const T = [0.16, 0.5, 0.92, 1.0], S = [1.06, 1.04, 1.22, 0.58];
  // Tapered at the waist, wide at the shoulders. The shoulder slope takes the pale yoke, the front of the
  // chest and upper back a lighter ice-blue panel, the lower flanks a deeper side panel (profile faces: 1 front, 3 and 7 sides).
  const pick = (k) => (k === 3 || k === 7 ? SIDE : TORSO);
  loft(shirt, T.map(axis), BODY, S, SHIRT, { pick, caps: false });
  // One flat, even hem band a touch proud of the shirt: straight sides, a flat bottom cap.
  loft(shirt, [axis(0.13), axis(0.2)], BODY, [1.12, 1.12], HEM, { caps: "a" });
  // Deeper electric-blue collar ring (no trim band) and neck.
  const up = V().subVectors(NECK, HIP).normalize();
  tube(shirt, NECK.clone().addScaledVector(up, -0.03), NECK.clone().addScaledVector(up, 0.035), 0.142, 0.12, DEEP, { n: 8, k: 0 });
  // A thin sun-yellow collar trim on top of the blue collar ring (the shirt's one tertiary touch).
  tube(glow, NECK.clone().addScaledVector(up, 0.02), NECK.clone().addScaledVector(up, 0.042), 0.132, 0.122, CUFF, { n: 8, k: 0 });
  tube(skin, NECK, at(NECK, HEAD, 0.6), 0.094, 0.084, SKIN, { n: 6 });
}

function arm({ sh, el, hand, f = 1 }) {
  ball(shirt, sh, 0.126, SLEEVE, 0.95);
  tube(shirt, sh, at(sh, el, 0.42), 0.11, 0.103, SLEEVE, { n: 7 });
  // A thin sun-yellow chamfered cuff closing the sleeve.
  extrude(glow, at(sh, el, 0.4), at(sh, el, 0.48), chamfer(0.23, 0.23, 0.06), CUFF, { side: Z, scaleB: 0.94 });
  // Upper arm and forearm: two tapered, near-octagonal prisms overlapping at the elbow (no hinge slab).
  tube(skin, at(sh, el, 0.45), at(sh, el, 1.05), 0.1, 0.092, SKIN, { n: 9, side: Z });
  // Forearm: one tapered nine-sided prism from elbow to wrist, then a short flare into a single
  // rounded six-sided fist block, all one continuous sand form (no wrist slab, no thumb spike).
  const fs = Math.min(1, f + 0.35), fr = (t) => (0.12 + (0.077 - 0.12) * (t / 0.88)) * fs;
  const d = V().subVectors(hand, el).normalize(), r = 0.093 * fs, w0 = at(el, hand, 0.8), c = hand.clone().addScaledVector(d, 0.01);
  tube(skin, at(el, hand, -0.04), w0, fr(0), fr(0.8), SKIN, { n: 9, side: Z, caps: "a" });
  const f0 = c.clone().addScaledVector(d, -r * 0.6);
  tube(skin, w0, f0, fr(0.8), r, SKIN, { n: 6, side: Z, caps: false });
  tube(skin, f0, c.clone().addScaledVector(d, r * 0.8), r, r * 0.8, SKIN, { n: 6, side: Z, caps: "b" });
}

export function buildTorso() {
  shorts();
  body();
  arm(ARMS.right);
  arm(ARMS.left);
}
