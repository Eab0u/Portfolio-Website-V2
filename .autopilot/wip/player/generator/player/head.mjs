// Head: a big, slightly tall faceted sand dome with no face and no face hints (toy proportions so it reads
// at small scale), tilted a touch forward, under a violet hair cap with three big flat hair plates.
import { HEAD_SKIN, HAIR, HAIR_CAP, HAIR_LIGHT, SKIN as EAR, BROW } from "./palette.mjs";
import { skin, hair, geosphere, extrude, chamfer, tube, V, Z, HEAD } from "./shared.mjs";
import { ringAround } from "../lib/shapes.mjs";

const R = 0.184, SY = 1.13;
// Hairline: a level ring above the brow (tilted only slightly back), so no view sees it on the eye line.
const H = V(-0.12, 1, 0).normalize(), BAND = [0.36, 0.5];
// The whole head tilts about 5 degrees forward (toward +x) so the dome is not a level, blank oval.
// It also leans about 6 degrees toward the lead (+z) leg.
const TILT = -0.15, LEAN = 0.1, X = V(1, 0, 0), rot = (d) => d.clone().applyAxisAngle(Z, TILT).applyAxisAngle(X, LEAN);
// Jaw: below the center the dome narrows up to 16 percent in x and z, so the head is not an egg.
const jaw = (p) => { const t = Math.max(0, (HEAD.y - p.y) / (R * SY)), k = 1 - 0.16 * t; return V(HEAD.x + (p.x - HEAD.x) * k, p.y, HEAD.z + (p.z - HEAD.z) * k); };
const tilt = (p) => rot(jaw(p).sub(HEAD)).add(HEAD);
const onHead = (d, s = 1) => tilt(HEAD.clone().add(V(d.x * R * s, d.y * R * SY * s, d.z * R * s)));

// A big flat hair plate hugging the cap: a thin chamfered slab from surface point `from` to `to`,
// narrowing toward its tip.
function plate(from, to, w, set = HAIR) {
  const a = onHead(from.clone().normalize(), 1.05), b = onHead(to.clone().normalize(), 1.09);
  const n = rot(from.clone().add(to).normalize()), side = V().crossVectors(n, V().subVectors(b, a)).normalize();
  extrude(hair, a, b, chamfer(w, 0.05, 0.016), set, { side, scaleB: 0.6 });
}

export function buildHead() {
  // A faceted dome narrowing at the jaw: one flat skin color in three value steps, no eyes or mouth.
  // A flush brow band of facets takes the darker sand step (a plane change, not a feature).
  const isBrow = (d) => d.x > 0.72 && d.y > 0.12 && d.y < 0.45;
  geosphere(HEAD, R, 1, SY, (a, b, c, dir) => skin.lit(tilt(a), tilt(b), tilt(c), isBrow(dir) ? BROW : HEAD_SKIN, rot(dir)));
  // Hair: a low-poly cap strictly above the hairline (wrapping the back down to a clean nape line).
  geosphere(HEAD, R * 1.03, 1, SY, (a0, b0, c0, dir) => {
    // The hairline sits higher on the forehead; facets past a side part (z > 0.18), plus
    // a scattered third of the rest, take the lighter violet so the cap is not a dark helmet.
    // On the sides the cap stops above the ear line, so skin shows from ear to cheek.
    const front = dir.x > 0.3, side = Math.abs(dir.z) > 0.5 && dir.y < 0.4;
    const keep = !side && (dir.dot(H) > BAND[0] + (front ? 0.3 : 0.04) || (dir.x < -0.3 && dir.y > 0.3));
    const light = dir.z > 0.18 || Math.floor((dir.x + 2 * dir.y + 3 * dir.z) * 3 + 9) % 3 === 0;
    if (keep) hair.lit(tilt(a0), tilt(b0), tilt(c0), light ? HAIR_LIGHT : HAIR_CAP, rot(dir));
  });
  // A few big plates: a front quiff sweeping forward and two short crown plates sweeping back above the ears.
  plate(V(0.1, 1, -0.06), V(0.85, 0.62, -0.1), 0.2, HAIR_LIGHT);
  plate(V(-0.05, 1, 0.1), V(-0.82, 0.62, 0.26), 0.15, HAIR_LIGHT);
  plate(V(-0.05, 1, -0.1), V(-0.82, 0.62, -0.26), 0.15);
  // Small faceted ear nubs at the cap edge break the dome's outline from the front and side (no face).
  for (const s of [1, -1]) {
    const a = onHead(V(-0.08, -0.02, s).normalize(), 0.9), b = onHead(V(-0.1, -0.02, s).normalize(), 1.12);
    tube(skin, a, b, 0.036, 0.028, EAR, { n: 6 });
  }
  // Planes only (still faceless): a low darker sand wedge on each cheek.
  for (const s of [1, -1]) {
    const d = V(0.72, -0.32, 0.55 * s).normalize(), n = rot(d), c = onHead(d, 0.985), apex = c.clone().addScaledVector(n, 0.012);
    const tri = ringAround(c, n, 0.06, 3, 0.25);
    tri.forEach((p, i) => skin.lit(p, tri[(i + 1) % 3], apex, BROW, V().subVectors(p, c).addScaledVector(n, 0.6)));
  }
}
