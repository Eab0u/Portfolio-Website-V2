// Head: a big, slightly tall faceted sand dome with no face and no face hints (toy proportions so it reads
// at small scale), tilted a touch forward, under a violet hair cap with three big flat hair plates.
import { HEAD_SKIN, HAIR, HAIR_CAP, HAIR_LIGHT } from "./palette.mjs";
import { skin, hair, geosphere, extrude, chamfer, V, Z, HEAD } from "./shared.mjs";

const R = 0.184, SY = 1.13;
// Hairline: a level ring above the brow (tilted only slightly back), so no view sees it on the eye line.
const H = V(-0.12, 1, 0).normalize(), BAND = [0.36, 0.5];
// The whole head tilts about 5 degrees forward (toward +x) so the dome is not a level, blank oval.
// It also leans about 6 degrees toward the lead (+z) leg.
const TILT = -0.09, LEAN = 0.1, X = V(1, 0, 0), rot = (d) => d.clone().applyAxisAngle(Z, TILT).applyAxisAngle(X, LEAN);
const tilt = (p) => rot(p.clone().sub(HEAD)).add(HEAD);
const onHead = (d, s = 1) => tilt(HEAD.clone().add(V(d.x * R * s, d.y * R * SY * s, d.z * R * s)));

// A big flat hair plate hugging the cap: a thin chamfered slab from surface point `from` to `to`,
// narrowing toward its tip.
function plate(from, to, w, set = HAIR) {
  const a = onHead(from.clone().normalize(), 1.05), b = onHead(to.clone().normalize(), 1.09);
  const n = rot(from.clone().add(to).normalize()), side = V().crossVectors(n, V().subVectors(b, a)).normalize();
  extrude(hair, a, b, chamfer(w, 0.05, 0.016), set, { side, scaleB: 0.6 });
}

export function buildHead() {
  // A clean faceted dome: one flat skin color in three value steps, large facets, no face, ears or notches.
  geosphere(HEAD, R, 1, SY, (a, b, c, dir) => skin.lit(tilt(a), tilt(b), tilt(c), HEAD_SKIN, rot(dir)));
  // Hair: a low-poly cap strictly above the hairline (wrapping the back down to a clean nape line).
  geosphere(HEAD, R * 1.05, 1, SY, (a0, b0, c0, dir) => {
    // The hairline sits higher on the forehead; facets past a side part (z > 0.18), plus
    // a scattered third of the rest, take the lighter violet so the cap is not a dark helmet.
    // On the sides the cap stops above the ear line, so skin shows from ear to cheek.
    const front = dir.x > 0.3, side = Math.abs(dir.z) > 0.55 && dir.y < 0.3;
    const keep = !side && (dir.dot(H) > BAND[0] + (front ? 0.3 : 0.04) || (dir.x < -0.32 && dir.y > -0.42));
    const light = dir.z > 0.18 || Math.floor((dir.x + 2 * dir.y + 3 * dir.z) * 3 + 9) % 3 === 0;
    if (keep) hair.lit(tilt(a0), tilt(b0), tilt(c0), light ? HAIR_LIGHT : HAIR_CAP, rot(dir));
  });
  // A few big plates: a front quiff sweeping forward and two crown plates sweeping back.
  plate(V(0.1, 1, -0.06), V(0.78, 0.6, -0.08), 0.15, HAIR_LIGHT);
  plate(V(-0.05, 1, 0.1), V(-0.78, 0.45, 0.4), 0.16, HAIR_LIGHT);
  plate(V(-0.05, 1, -0.1), V(-0.78, 0.45, -0.4), 0.16);
}
