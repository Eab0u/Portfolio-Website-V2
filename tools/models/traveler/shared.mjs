// Traveler skeleton (joint pivots in model space), one soup set per rig node, and small shape helpers.
// The figure faces +z, stands on y = 0 and is about 1.0 tall; its own left is +x. Generic helpers
// come from tools/models/lib/.
import { setSeed, rr } from "../lib/rng.mjs";
import { V } from "../lib/soup.mjs";
import { band, fan } from "../lib/rings.mjs";
import { extrude, chamfer, circle, rect } from "../lib/extrude.mjs";
import { skin, loft, tube, geosphere } from "../lib/forms.mjs";
import { soups } from "../lib/rig.mjs";
export { rr, V, band, fan, extrude, chamfer, circle, rect, skin, loft, tube, geosphere };

setSeed(20261213);

// Pivots: hips for the legs and torso, neck for the head, shoulders for the arms, the strap line for
// the pack and the knot for the scarf tails.
export const J = {
  hip: V(0, 0.27, 0), legL: V(0.07, 0.27, 0), legR: V(-0.07, 0.27, 0),
  neck: V(0, 0.54, 0), armL: V(0.128, 0.47, 0), armR: V(-0.128, 0.47, 0),
  pack: V(0, 0.48, -0.12), knot: V(0.072, 0.535, 0.086),
};
export const HC = V(0, 0.705, 0.012); // head center

// One soup per material key, per node (each node exports its own meshes).
export const S = {
  head: soups(["skin", "coral", "sun", "violet"]),
  torso: soups(["coat", "sun", "coral", "mint"]),
  armL: soups(["coat", "mint", "sun"]), armR: soups(["coat", "mint", "sun"]),
  legL: soups(["violet", "coral", "sun"]), legR: soups(["violet", "coral", "sun"]),
  pack: soups(["coral", "violet", "sun", "glow"]),
  scarf: soups(["mint", "sun"]),
};

// A small bead: an icosahedron with radii (rx, ry, rz) in a frame whose z axis is `n` (a surface
// normal) and whose x axis is level, so flat features (eyes, cheeks) sit snug on a curved surface.
export function bead(soup, c, n, [rx, ry, rz], set) {
  const z = n.clone().normalize(), x = V(0, 1, 0).cross(z).normalize(), y = V().crossVectors(z, x);
  geosphere(V(0, 0, 0), 1, 0, (a, b, e) => {
    const at = (p) => c.clone().addScaledVector(x, p.x * rx).addScaledVector(y, p.y * ry).addScaledVector(z, p.z * rz);
    const A = at(a), B = at(b), E = at(e);
    soup.lit(A, B, E, set, V().add(A).add(B).add(E).divideScalar(3).sub(c));
  });
}

// A faceted ball (subdivided icosahedron) with radii r, optionally choosing a set per face via pick(dir).
export function ballAt(soup, c, r, div, set, pick) {
  geosphere(c, r, div, (a, b, e, dir) => soup.lit(a, b, e, pick ? pick(dir) : set, dir));
}
