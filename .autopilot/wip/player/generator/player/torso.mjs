// Torso and arms: plain off-white shorts with a same-color waistband, a solid chunky blue shirt (flared
// hem lip, wide chest, sloped shoulders, blue shade facets only, no stripes or trim), round shoulder caps,
// short sleeves with plain blue cuff lips, a collar ring one shirt step darker, a sand neck, and sand arms with block elbow hinges, sun wristbands
// and fists, swinging against the legs.
import { SHIRT, YOKE, SIDE, SHADE_PANEL, COLLAR, SHORTS, SKIN, CUFF } from "./palette.mjs";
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
  // Solid blue; the top band (shoulder slope) takes a violet-leaning blue so it reads as a plane, and the
  // narrow +z flank face (7 of the chamfer profile) is one shirt step darker from hem to chest.
  const pick = (k, seg) => (seg === 4 ? YOKE : k === 7 && seg >= 1 && seg <= 3 ? SIDE : SHIRT);
  loft(shirt, T.map(axis), BODY, S, SHIRT, { pick, caps: "a" });
  // Plain blue hem lip a touch proud of the shirt, so the hem reads as a chunky edge, not a stripe.
  loft(shirt, [axis(0.145), axis(0.19)], BODY, [1.125, 1.115], SHIRT, { caps: "a" });
  loft(shirt, [axis(0.19), axis(0.21)], BODY, [1.115, 1.095], SHIRT, { caps: false });
  shadePanel(1);
  shadePanel(-1);
  // Collar ring and neck.
  const up = V().subVectors(NECK, HIP).normalize();
  tube(shirt, NECK.clone().addScaledVector(up, -0.03), NECK.clone().addScaledVector(up, 0.035), 0.142, 0.12, COLLAR, { n: 8, k: 0 });
  tube(skin, NECK, at(NECK, HEAD, 0.6), 0.094, 0.084, SKIN, { n: 6 });
}

// A violet-leaning shade panel on the -z half of the chest (side 1) or back (side -1): three rows that
// follow the shirt surface with a slanted inner edge, so it reads as two or three angled facets.
function shadePanel(side) {
  const up = V().subVectors(NECK, HIP).normalize(), w = V().crossVectors(up, Z).multiplyScalar(side);
  const row = (t, s, u0, u1) => [u0, u1].map((u) => axis(t).addScaledVector(Z, u * s).addScaledVector(w, 0.155 * s + 0.008));
  const R = [row(0.26, 1.07, -0.165, -0.12), row(0.45, 1.02, -0.165, -0.03), row(0.66, 1.11, -0.15, 0.05)];
  for (let i = 0; i < 2; i++) {
    const [a, b] = R[i], [c, d] = R[i + 1];
    shirt.lit(a, b, d, SHADE_PANEL, w);
    shirt.lit(a, d, c, SHADE_PANEL, w);
  }
}

function arm({ sh, el, hand }) {
  ball(shirt, sh, 0.126, YOKE, 0.95);
  tube(shirt, sh, at(sh, el, 0.48), 0.11, 0.101, SHIRT, { n: 7 });
  // Plain blue cuff lip, a touch wider than the sleeve.
  tube(shirt, at(sh, el, 0.44), at(sh, el, 0.54), 0.113, 0.11, SHIRT, { n: 7 });
  tube(skin, at(sh, el, 0.45), el, 0.095, 0.088, SKIN, { n: 6 });
  // Elbow hinge: a bevelled block a touch wider than both segments, so the bend reads at every angle.
  joint(skin, at(sh, el, 0.88), at(el, hand, 0.16), 0.175, SKIN);
  // Forearm tapers firmly from elbow to wrist, with a sun-yellow wristband (same yellow as the sock cuffs).
  tube(skin, el, at(el, hand, 0.88), 0.1, 0.064, SKIN, { n: 6 });
  tube(glow, at(el, hand, 0.62), at(el, hand, 0.74), 0.083, 0.078, CUFF, { n: 6 });
  mitt(el, hand);
}

// A compact closed fist about 1.3x the wrist width: a short bevelled block, narrower at the knuckles,
// with a chamfered thumb wedge tucked along its side.
function mitt(el, hand) {
  const d = V().subVectors(hand, el).normalize(), top = V().crossVectors(Z, d).normalize();
  extrude(skin, hand.clone().addScaledVector(d, -0.065), hand.clone().addScaledVector(d, -0.03), chamfer(0.143, 0.138, 0.038), SKIN, { side: Z, scaleB: 1.12 });
  extrude(skin, hand.clone().addScaledVector(d, -0.035), hand.clone().addScaledVector(d, 0.035), chamfer(0.165, 0.16, 0.05), SKIN, { side: Z, scaleB: 0.84 });
  const t0 = hand.clone().addScaledVector(top, 0.07).addScaledVector(d, -0.015);
  extrude(skin, t0, t0.clone().addScaledVector(d, 0.06).addScaledVector(top, -0.012), chamfer(0.05, 0.055, 0.016), SKIN, { side: top, scaleB: 0.7 });
}

export function buildTorso() {
  shorts();
  body();
  arm(ARMS.right);
  arm(ARMS.left);
}
