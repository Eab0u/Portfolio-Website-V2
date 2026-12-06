// Broth surface details: flat hexagon flecks in offWhite and sun floating in the open broth between
// the noodles and the rim, plus small sun-yellow oil diamonds for rhythm. Flecks lie on the nest
// dome surface; offWhite goes in the warm EggWhite mesh, sun in the Yolk mesh.
import { EGG_WHITE, YOLK } from "./palette.mjs";
import { egg, yolk, fan, ringAround, V, UP, heapY } from "./shared.mjs";

const at = (r, a, lift) => { const x = Math.cos(a) * r, z = Math.sin(a) * r; return V(x, heapY(x, z) + lift, z); };

export function buildBrothBits() {
  // Front-right arc (open broth clear of the chopsticks in the angle 0 view) gets most of them.
  [[0.6, 0.5], [0.56, 0.9], [0.6, 1.2], [0.68, 2.6], [0.68, 4.3], [0.69, 5.6]].forEach(([r, a], i) => {
    const c = at(r, a, 0.02), ring = ringAround(c, UP, i % 2 ? 0.052 : 0.06, 6, i * 0.31);
    fan(i % 2 ? yolk : egg, ring, c, i % 2 ? YOLK : EGG_WHITE, () => UP);
  });
  // Oil diamonds: two triangles each, long along the tangent.
  [[0.64, 0.72], [0.63, 2.12], [0.62, 3.7]].forEach(([r, a]) => {
    const c = at(r, a, 0.014), t = V(-Math.sin(a), 0, Math.cos(a)), o = V(Math.cos(a), 0, Math.sin(a));
    const p = [c.clone().addScaledVector(t, 0.05), c.clone().addScaledVector(o, 0.022), c.clone().addScaledVector(t, -0.05), c.clone().addScaledVector(o, -0.022)];
    yolk.lit(p[0], p[1], p[2], YOLK, UP); yolk.lit(p[0], p[2], p[3], YOLK, UP);
  });
}
