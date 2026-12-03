// Head: a big, slightly tall faceted sand dome with no face and no face hints (toy proportions so it reads
// at small scale): cheekbone, deep jaw and chin facets break the sides into planes, ear nubs, and a simple
// violet hair cap above a level hairline that wraps the back of the head, with three low back spikes.
import { SKIN, HEAD_SKIN, HAIR } from "./palette.mjs";
import { skin, hair, geosphere, ball, V, HEAD } from "./shared.mjs";
import { ringAround } from "../lib/shapes.mjs";

const R = 0.184, SY = 1.13;
// Hairline: a level ring above the brow (tilted only slightly back), so no view sees it on the eye line.
const H = V(-0.12, 1, 0).normalize(), BAND = [0.36, 0.5];
const onHead = (d, s = 1) => HEAD.clone().add(V(d.x * R * s, d.y * R * SY * s, d.z * R * s));

// A three-sided spike from the hair surface along `dir`, bent by `bend`.
function spike(dir, len, bend, w = 0.045) {
  const d = dir.clone().normalize(), base = onHead(d, 1.03);
  const tip = base.clone().addScaledVector(d, len).add(bend.clone().multiplyScalar(len));
  const ring = ringAround(base, d, w, 3, 0.25), mid = base.clone().lerp(tip, 0.3);
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % 3];
    hair.lit(p, q, tip, HAIR, V().add(p).add(q).add(tip).divideScalar(3).sub(mid));
  });
}

export function buildHead() {
  geosphere(HEAD, R, 1, SY, (a, b, c, dir) => skin.lit(a, b, c, HEAD_SKIN, dir));
  // Cheekbone: a low four-sided pyramid on each side, so the side of the head breaks into planes.
  for (const s of [1, -1]) {
    const kd = V(0.18, 0.08, s * 0.98).normalize(), q4 = ringAround(onHead(kd, 0.97), kd, 0.07, 4, 0.5);
    q4.forEach((p, i) => skin.lit(p, q4[(i + 1) % 4], onHead(kd, 1.07), HEAD_SKIN, V().subVectors(p, HEAD)));
  }
  // Cheek and jaw plane: a low three-facet pyramid on each lower cheek, so the side of the face is not one slab.
  for (const s of [1, -1]) {
    const jd = V(0.12, -0.55, s * 0.83).normalize(), tri3 = ringAround(onHead(jd, 0.97), jd, 0.095, 3, 0.25);
    tri3.forEach((p, i) => skin.lit(p, tri3[(i + 1) % 3], onHead(jd, 1.15), HEAD_SKIN, V().subVectors(p, HEAD)));
  }
  // Chin facet: a low five-sided pyramid on the jaw (no ball, so no notch where it meets the head).
  const cd = V(0.5, -0.8, 0).normalize(), ring5 = ringAround(onHead(cd, 0.97), cd, 0.065, 5, 0.5);
  ring5.forEach((p, i) => skin.lit(p, ring5[(i + 1) % 5], onHead(cd, 1.1), SKIN, V().subVectors(p, HEAD)));
  for (const s of [1, -1]) ball(skin, onHead(V(-0.08, -0.05, s), 1.0), 0.046, HEAD_SKIN, 1.25);
  // Hair: strictly above the hairline, one clean edge (nothing crosses the brow, temple or cheek).
  geosphere(HEAD, R * 1.05, 2, SY, (a, b, c, dir) => {
    // The cap also wraps the back of the head down to a clean nape line, so the back view is not a sand slab.
    if (dir.dot(H) > BAND[0] + 0.04 || (dir.x < -0.32 && dir.y > -0.42)) hair.lit(a, b, c, HAIR, dir);
  });
  // Three low, chunky wedges sweeping back.
  [[-0.5, 0.8, 0.3], [-0.72, 0.6, 0], [-0.5, 0.8, -0.3]].forEach(([x, y, z]) => spike(V(x, y, z), 0.07, V(-0.7, -0.2, 0), 0.07));
}
