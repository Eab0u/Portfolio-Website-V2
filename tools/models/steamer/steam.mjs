// Four faceted steam wisps rising from the lid around the knob, spaced between the preview views so none
// hides the lamp stem: square-section tubes along a clear S curve, tapering to a fine tip, graded from
// ice at the base to off-white at the tip.
import { steamSet } from "./palette.mjs";
import { steam, band, fan, ringAround, V, LID_Y } from "./shared.mjs";

function wisp(x, z, y0, h, turn) {
  const n = 8, side = V(Math.cos(turn), 0, Math.sin(turn)), path = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), s = 0.038 * Math.sin(t * Math.PI * 2) * (0.4 + t);
    return V(x + side.x * s, y0 + h * t, z + side.z * s);
  });
  const rad = (i) => 0.029 * (1 - i / (n - 1)) + 0.004;
  const rings = path.map((p, i) => ringAround(p, V().subVectors(path[Math.min(n - 1, i + 1)], path[Math.max(0, i - 1)]), rad(i), 4, i * 0.12));
  for (let i = 0; i < n - 1; i++) {
    const c = path[i].clone().add(path[i + 1]).multiplyScalar(0.5);
    band(steam, rings[i], rings[i + 1], steamSet(i / (n - 2)), (p) => V().subVectors(p, c));
  }
  fan(steam, rings[0], path[0].clone().add(V(0, -0.015, 0)), steamSet(0), () => V(0, -1, 0));
  fan(steam, rings[n - 1], path[n - 1].clone().add(V(0, 0.012, 0)), steamSet(1), () => V(0, 1, 0));
}

export function buildSteam() {
  // Preview cameras look from 53, 143, 233 and 323 degrees, so the wisps sit halfway between them.
  [[8, 0.17], [98, 0.15], [188, 0.16], [278, 0.13]].forEach(([deg, h], i) => {
    const a = (deg / 180) * Math.PI;
    wisp(Math.cos(a) * 0.25, Math.sin(a) * 0.25, LID_Y + 0.15, h, a + 1.6 + i);
  });
}
