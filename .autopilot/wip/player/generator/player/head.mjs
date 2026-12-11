// Head: a big, slightly tall faceted sand dome with no face and no face hints (toy proportions so it reads
// at small scale), tilted a touch forward, under a faceted violet dome cap with a lighter fringe notch.
import { HEAD_SKIN, HAIR, HAIR_LIGHT, SKIN as EAR } from "./palette.mjs";
import { skin, hair, geosphere, tube, band, fan, V, Z, HEAD } from "./shared.mjs";

const R = 0.24, SY = 1.13;
// The whole head tilts about 27 degrees forward (toward +x) so the dome is not a level, blank oval.
// It also leans about 6 degrees toward the lead (+z) leg.
const TILT = -0.47, LEAN = 0.1, X = V(1, 0, 0), rot = (d) => d.clone().applyAxisAngle(Z, TILT).applyAxisAngle(X, LEAN);
// Jaw: below the center the dome narrows up to 16 percent in x and z, so the head is not an egg.
const jaw = (p) => { const t = Math.max(0, (HEAD.y - p.y) / (R * SY)), k = 1 - 0.16 * t; return V(HEAD.x + (p.x - HEAD.x) * k, p.y, HEAD.z + (p.z - HEAD.z) * k); };
// Big planes: the front is cut flat (one face plane) and both sides flattened (two side planes), so the
// sun gives the head two or three large values instead of many small triangles.
// `s` scales the cut planes with the shell, so the hair cap never lies coplanar with the skin (no z-fighting).
const plane = (p, s) => { const d = p.sub(HEAD), x = R * 0.56 * s, z = R * 0.76 * s; d.x = Math.min(d.x, x); d.z = Math.max(-z, Math.min(d.z, z)); return d.add(HEAD); };
const tilt = (p, s = 1) => rot(plane(jaw(p), s).sub(HEAD)).add(HEAD);
const onHead = (d, s = 1) => tilt(HEAD.clone().add(V(d.x * R * s, d.y * R * SY * s, d.z * R * s)));

// A point on a shell of scale s around the head (cut planes scaled too, so shells never touch the skin).
const shell = (d, s) => tilt(HEAD.clone().add(V(d.x * R * s, d.y * R * SY * s, d.z * R * s)), s);
// Hair cap: one faceted eight-sided dome. The hairline ring sits high at the brow, at ear height on the
// sides and low at the nape; a mid ring and a crown point close it, so the cap reads as a few big facets.
function cap() {
  const ring = (lift, s) => Array.from({ length: 8 }, (_, i) => {
    const t = ((i + 0.5) / 8) * Math.PI * 2, c = Math.cos(t), y = lift(c);
    const h = Math.sqrt(1 - y * y);
    return shell(V(c * h, y, Math.sin(t) * h), s);
  });
  const low = ring((c) => 0.12 + 0.38 * c, 1.15), mid = ring((c) => 0.45 + 0.2 * c, 1.15), hi = ring((c) => 0.78 + 0.06 * c, 1.12);
  const out = (p) => V().subVectors(p, HEAD);
  // The fringe: the two brow facets of the lower band, one violet step lighter and flush with the cap.
  band(hair, low, mid, HAIR, out, (i) => (i === 0 || i === 7 ? HAIR_LIGHT : HAIR));
  band(hair, mid, hi, HAIR, out);
  // Crown point sits just above the top ring, so the dome closes without a spike.
  fan(hair, hi, shell(V(0, 1, 0), 1.08), HAIR, out);
}

export function buildHead() {
  // A faceted dome narrowing at the jaw: one flat skin color in three value steps, no eyes or mouth.
  geosphere(HEAD, R, 1, SY, (a, b, c, dir) => skin.lit(tilt(a), tilt(b), tilt(c), HEAD_SKIN, rot(dir)));
  cap();
  // Small faceted ear nubs at the cap edge break the dome's outline from the front and side (no face).
  for (const s of [1, -1]) {
    const a = onHead(V(-0.08, -0.02, s).normalize(), 0.9), b = onHead(V(-0.1, -0.02, s).normalize(), 1.12);
    tube(skin, a, b, 0.036, 0.028, EAR, { n: 6 });
  }
}
