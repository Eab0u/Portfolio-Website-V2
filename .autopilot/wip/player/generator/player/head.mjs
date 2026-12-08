// Head: a big, slightly tall faceted sand dome with no face and no face hints (toy proportions so it reads
// at small scale), tilted a touch forward, under a violet hair cap with three big flat hair plates.
import { HEAD_SKIN, HAIR, HAIR_CAP, HAIR_LIGHT, SKIN as EAR } from "./palette.mjs";
import { skin, hair, geosphere, extrude, chamfer, tube, V, Z, HEAD } from "./shared.mjs";

const R = 0.184, SY = 1.13;
// Hairline: a level ring above the brow (tilted only slightly back), so no view sees it on the eye line.
const H = V(-0.12, 1, 0).normalize(), BAND = [0.36, 0.5];
// The whole head tilts about 15 degrees forward (toward +x) so the dome is not a level, blank oval.
// It also leans about 6 degrees toward the lead (+z) leg.
const TILT = -0.27, LEAN = 0.1, X = V(1, 0, 0), rot = (d) => d.clone().applyAxisAngle(Z, TILT).applyAxisAngle(X, LEAN);
// Jaw: below the center the dome narrows up to 16 percent in x and z, so the head is not an egg.
const jaw = (p) => { const t = Math.max(0, (HEAD.y - p.y) / (R * SY)), k = 1 - 0.16 * t; return V(HEAD.x + (p.x - HEAD.x) * k, p.y, HEAD.z + (p.z - HEAD.z) * k); };
// Big planes: the front is cut flat (one face plane) and both sides flattened (two side planes), so the
// sun gives the head two or three large values instead of many small triangles.
const plane = (p) => { const d = p.sub(HEAD); d.x = Math.min(d.x, R * 0.66); d.z = Math.max(-R * 0.84, Math.min(d.z, R * 0.84)); return d.add(HEAD); };
const tilt = (p) => rot(plane(jaw(p)).sub(HEAD)).add(HEAD);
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
  geosphere(HEAD, R, 1, SY, (a, b, c, dir) => skin.lit(tilt(a), tilt(b), tilt(c), HEAD_SKIN, rot(dir)));
  // Hair: a low-poly cap strictly above the hairline (wrapping the back down to a clean nape line).
  geosphere(HEAD, R * 1.03, 1, SY, (a0, b0, c0, dir) => {
    // The hairline sits higher on the forehead; facets past a side part (z > 0.18), plus
    // a scattered third of the rest, take the lighter violet so the cap is not a dark helmet.
    // On the sides the cap stops above the ear line; at the back it runs down to the nape, so the back of the head never reads as a blank face.
    const front = dir.x > 0.3, side = Math.abs(dir.z) > 0.5 && dir.y < 0.4 && dir.x > -0.3;
    const keep = !side && (dir.dot(H) > BAND[0] + (front ? 0.3 : 0.04) || (dir.x < -0.22 && dir.y > -0.42));
    const light = dir.z > 0.18 || Math.floor((dir.x + 2 * dir.y + 3 * dir.z) * 3 + 9) % 3 === 0;
    // Behind the crown the cap takes the full three-step violet, so the back of the head shows value steps.
    if (keep) hair.lit(tilt(a0), tilt(b0), tilt(c0), light ? HAIR_LIGHT : dir.x < -0.2 ? HAIR : HAIR_CAP, rot(dir));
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
}
