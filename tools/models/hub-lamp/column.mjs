// The post: a tall octagonal violet column with a flared foot, sun collars low, middle and high, and
// a mint vine climbing it in a loose spiral with alternating leaves and three coral blooms.
import { VIOLET, VIOLET_DEEP, VIOLET_LIGHT, SUN, MINT, LEAF, LEAF_ALT, BLOOM } from "./palette.mjs";
import { violet, sunny, vine, tiles, V, fan, extrude, rect, circle, PLINTH_TOP, POST_TOP } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";

const OCT = circle(1, 8);
const collar = (y, r) => stack(sunny, 0, 0, [[y, r * 0.88], [y + 0.02, r], [y + 0.09, r], [y + 0.11, r * 0.88]], OCT, () => SUN, false);

// A leaf: a diamond blade leaning out and up from the vine, so its face turns toward the viewer.
function leaf(p, out, set) {
  const side = V(0, 1, 0).cross(out).normalize(), dir = out.clone().multiplyScalar(0.55).add(V(0, 0.83, 0)).normalize();
  const tip = p.clone().addScaledVector(dir, 0.3), mid = p.clone().addScaledVector(dir, 0.13);
  const a = mid.clone().addScaledVector(side, 0.1), b = mid.clone().addScaledVector(side, -0.1), n = side.clone().cross(dir);
  for (const s of [1, -1]) { vine.lit(p, a, tip, set, n.clone().multiplyScalar(s)); vine.lit(p, tip, b, set, n.clone().multiplyScalar(s)); }
}

function bloom(c, out) {
  const side = V(0, 1, 0).cross(out).normalize(), up = out.clone().cross(side).normalize();
  const star = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2, r = i % 2 ? 0.05 : 0.12; return c.clone().addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r); });
  fan(tiles, star, c.clone().addScaledVector(out, 0.012), BLOOM, () => out);
  fan(sunny, star.filter((_, i) => i % 2).map((p) => c.clone().lerp(p, 0.6).addScaledVector(out, 0.014)), c.clone().addScaledVector(out, 0.03), SUN, () => out);
}

export function buildColumn() {
  stack(violet, 0, 0, [[PLINTH_TOP - 0.02, 0.33], [PLINTH_TOP + 0.06, 0.29], [PLINTH_TOP + 0.16, 0.24], [POST_TOP - 0.1, 0.22],
    [POST_TOP - 0.04, 0.25], [POST_TOP, 0.25]], OCT, (i) => (i === 0 ? VIOLET_DEEP : i === 3 ? VIOLET_LIGHT : VIOLET), true);
  collar(PLINTH_TOP + 0.16, 0.27); collar(0.92, 0.255); collar(POST_TOP - 0.2, 0.25);
  // Vine: a spiral of short square rods, a leaf every other step, blooms at three points.
  const N = 24, pt = (t) => { const a = t * Math.PI * 2 * 2.3 + 0.6, r = 0.255 - t * 0.02; return V(Math.cos(a) * r, 0.5 + t * 0.85, Math.sin(a) * r); };
  for (let i = 0; i < N; i++) {
    const a = pt(i / N), b = pt((i + 1) / N);
    extrude(vine, a, b, rect(0.05, 0.05), MINT, { caps: false });
    const out = V(a.x, 0, a.z).normalize();
    if (i % 3 !== 2) leaf(a, i % 4 ? out.clone().applyAxisAngle(V(0, 1, 0), 0.5) : out.clone().applyAxisAngle(V(0, 1, 0), -0.5), i % 4 ? LEAF : LEAF_ALT);
    if (i === 5 || i === 13 || i === 21) bloom(a.clone().addScaledVector(out, 0.03), out);
  }
}
