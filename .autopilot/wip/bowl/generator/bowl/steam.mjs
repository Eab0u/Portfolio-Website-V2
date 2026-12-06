// A small faceted steam wisp rising from just above the noodle heap: a square-section tube along a
// two-curl S path (a lazy helix, so it reads as a curl from every side), wide at the base and
// tapering to a point. OffWhite STEAM steps, in the warm-glow EggWhite mesh.
import { STEAM } from "./palette.mjs";
import { egg, band, fan, ringAround, V, heapY } from "./shared.mjs";

export function buildSteam(x = 0.05, z = -0.47) {
  const n = 9, y0 = heapY(x, z) + 0.1, path = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), a = t * Math.PI * 2;
    return V(x + 0.075 * Math.sin(a) * (0.6 + t), y0 + 0.34 * t, z + 0.045 * Math.cos(a) * (0.6 + t));
  });
  // Wide base (0.047) tapering to a fine tip.
  const rad = (i) => 0.04 * (1 - i / n) + 0.007;
  const rings = path.map((p, i) => ringAround(p, V().subVectors(path[Math.min(n - 1, i + 1)], path[Math.max(0, i - 1)]), rad(i), 4, i * 0.12));
  for (let i = 0; i < n - 1; i++) {
    const c = path[i].clone().add(path[i + 1]).multiplyScalar(0.5);
    band(egg, rings[i], rings[i + 1], STEAM, (p) => V().subVectors(p, c));
  }
  fan(egg, rings[0], path[0].clone().add(V(0, -0.02, 0)), STEAM, () => V(0, -1, 0));
  fan(egg, rings[n - 1], path[n - 1].clone().add(V(0, 0.03, 0)), STEAM, () => V(0, 1, 0));
}
