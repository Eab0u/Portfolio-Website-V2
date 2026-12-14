// Torso and arms: plain off-white shorts with a same-color waistband, a solid chunky blue shirt (flared plain
// hem lip, a few flat planes: light shoulder slope, sun-side front, deep back, no stripes or trim bands), chamfered
// six-sided shoulder caps, short plain sleeves, a blue collar ring, a sand neck, and sand arms whose forearm tapers into one continuous faceted fist with a thumb wedge.
import { SHIRT, HEM, SIDE, UNDERARM, TORSO, SLEEVE, DEEP, SHORTS, WAIST, SKIN, CUFF, KNUCKLE } from "./palette.mjs";
import { shirt, pale, skin, glow, loft, tube, extrude, chamfer, circle, ball, V, Z, HIP, NECK, HEAD, ARMS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);
const axis = (t) => at(HIP, NECK, t);
const BODY = chamfer(0.5, 0.31, 0.08);

function shorts() {
  // Ends inside the shirt (no waistband ledge, so nothing pokes through the hem).
  loft(pale, [axis(-0.14), axis(0.05), axis(0.19)], BODY, [1.12, 1.15, 1.0], SHORTS, { caps: "a" });
  // A thin brighter cream waistband line showing just under the shirt hem.
  loft(pale, [axis(0.085), axis(0.12)], BODY, [1.07, 1.06], WAIST, { caps: false });
}

// Shirt planes: each face takes one flat blue chosen by where it faces (no per-triangle lighting steps), and
// every ring is the same chamfered profile scaled along a straight axis, so each face is one planar quad.
const flat = (c) => [c, c, c];
const L = flat(SHIRT[0]), H = flat(TORSO[0]), M = flat(SHIRT[1]), D = flat(SIDE[0]);
// Profile faces: 0 sun-side front corner, 1 front, 2 far front corner, 3 far side, 4-6 back, 7 sun-side flank.
const FACE = [L, M, M, D, D, D, D, H];
// Segments: 0 waist to chest, 1 chest to shoulder (a lighter front = the chest crease), 2 the chamfered
// shoulder slope up to the neck (light on top, mid at the back).
// Under each arm (segment 1, side faces 3 and 7) a deeper blue panel breaks up the back and flank slab.
// Segment 0 is the lower back below a waist crease; its back faces take the mid blue, so the back reads as two planes.
const pick = (k, seg) => (seg === 0 ? (k >= 4 && k <= 6 ? M : FACE[k]) : pick3(k, seg - 1));
const pick3 = (k, seg) => (seg === 2 ? (k >= 3 && k <= 6 ? M : L) : seg === 1 && (k === 3 || k === 7) ? UNDERARM : seg === 1 && k === 1 ? H : FACE[k]);

function body() {
  // The body tapers about 18 percent from shoulder to waist, so the back reads as a trapezoid.
  loft(shirt, [0.16, 0.46, 0.72, 0.9, 1.0].map(axis), BODY, [0.98, 1.08, 1.2, 1.26, 0.58], SHIRT, { pick, caps: false });
  // Hem: a chamfered bevel facing down (one deep plane), then a straight lip with the body's planes.
  loft(shirt, [axis(0.11), axis(0.135), axis(0.2)], BODY, [0.97, 1.08, 1.04], HEM, { caps: "a", pick: (k, seg) => (seg === 0 ? D : FACE[k]) });
  // Deeper electric-blue collar ring (no trim band) and neck.
  const up = V().subVectors(NECK, HIP).normalize();
  tube(shirt, NECK.clone().addScaledVector(up, -0.03), NECK.clone().addScaledVector(up, 0.035), 0.142, 0.12, DEEP, { n: 8, k: 0 });
  // A thin sun-yellow collar trim on top of the blue collar ring (the shirt's one tertiary touch).
  tube(glow, NECK.clone().addScaledVector(up, 0.02), NECK.clone().addScaledVector(up, 0.042), 0.132, 0.122, CUFF, { n: 8, k: 0 });
  tube(skin, NECK, at(NECK, HEAD, 0.6), 0.094, 0.084, SKIN, { n: 6 });
}

function arm({ sh, el, hand, f = 1 }) {
  // Sleeve: one six-sided loft with a chamfered shoulder cap (inner end, shoulder, sleeve end), two flat blues.
  const sd = V().subVectors(el, sh).normalize();
  loft(shirt, [sh.clone().addScaledVector(sd, -0.07), sh.clone().addScaledVector(sd, 0.01), at(sh, el, 0.42)], circle(1, 6), [0.08, 0.13, 0.108], SLEEVE, { pick: (k) => (k < 3 ? L : M) });
  // A thin sun-yellow chamfered cuff closing the sleeve.
  extrude(glow, at(sh, el, 0.4), at(sh, el, 0.48), chamfer(0.23, 0.23, 0.06), CUFF, { side: Z, scaleB: 0.94 });
  // Upper arm and forearm: two tapered, near-octagonal prisms overlapping at the elbow (no hinge slab).
  tube(skin, at(sh, el, 0.45), at(sh, el, 1.05), 0.1, 0.092, SKIN, { n: 9, side: Z });
  // Forearm and fist: one continuous eight-sided loft (elbow, mid, wrist, fist base, knuckles, fist end), the
  // fist a touch wider than the forearm top, plus a small thumb wedge on top.
  const fs = Math.min(1, f + 0.35), d = V().subVectors(hand, el).normalize(), c = hand.clone().addScaledVector(d, 0.01);
  const pts = [at(el, hand, -0.04), at(el, hand, 0.4), at(el, hand, 0.78), c.clone().addScaledVector(d, -0.07), c, c.clone().addScaledVector(d, 0.07)];
  // The knuckle segment takes a lighter sand, so the fist reads as palm plus knuckle ridge, not one block.
  loft(skin, pts, circle(1, 8, 0), [0.115, 0.1, 0.078, 0.112, 0.122, 0.086].map((r) => r * fs), SKIN, { pick: (k, seg) => (seg === 4 ? KNUCKLE : SKIN) });
  const up = V().crossVectors(d, Z).normalize(), tb = c.clone().addScaledVector(up, -0.1 * fs).addScaledVector(d, -0.04);
  tube(skin, tb, tb.clone().addScaledVector(d, 0.08).addScaledVector(up, -0.015), 0.04 * fs, 0.026 * fs, KNUCKLE, { n: 5 });
}

export function buildTorso() {
  shorts();
  body();
  arm(ARMS.right);
  arm(ARMS.left);
}
