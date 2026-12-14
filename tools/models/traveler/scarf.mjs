// Scarf tails from a knot at the front left of the neck: one hangs down the chest, one flies back over the
// left shoulder like it caught the wind. Each tail is a thick mint ribbon with a sun stripe and a fringe.
import { MINT, MINT_RIB, SUN } from "./palette.mjs";
import { S, J, V, loft, fan, bead } from "./shared.mjs";
import { panelZ } from "./torso.mjs";

const { mint, sun } = S.scarf;
const X = V(1, 0, 0);
const flat = (w, h) => [[w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]];

// Ribbon along pts with widths ws; the last segment before the fringe is a sun stripe.
function tail(pts, ws) {
  const n = pts.length, prof = flat(1, 0.02);
  const sc = ws.map((w) => [w, 1]);
  loft(mint, pts.slice(0, n - 2), prof, sc.slice(0, n - 2), MINT, { side: X, caps: "a" });
  loft(sun, pts.slice(n - 3, n - 1), prof, sc.slice(n - 3, n - 1).map(([w]) => [w * 1.04, 1.15]), SUN, { side: X, caps: false });
  loft(mint, pts.slice(n - 2), prof, sc.slice(n - 2), MINT_RIB, { side: X, caps: "b" });
  // Fringe: three small wedges past the end.
  const e = pts[n - 1], d = V().subVectors(e, pts[n - 2]).normalize(), u = V().crossVectors(d, V(0, 0, 1)).lengthSq() > 0.01 ? X.clone().addScaledVector(d, -X.dot(d)).normalize() : X;
  const w = ws[n - 1];
  for (const k of [-0.33, 0, 0.33]) {
    const b = e.clone().addScaledVector(u, k * w), o = V().crossVectors(d, u).multiplyScalar(0.008);
    fan(mint, [b.clone().addScaledVector(u, 0.013).add(o), b.clone().addScaledVector(u, -0.013).add(o), b.clone().sub(o)], b.clone().addScaledVector(d, 0.03), MINT_RIB, (p) => V().subVectors(p, b));
  }
}

export function buildScarf() {
  const k = J.knot;
  bead(mint, k, V(0.5, 0.1, 1), [0.036, 0.032, 0.03], MINT);
  tail([k.clone().add(V(0.004, -0.01, 0.01)), V(0.082, 0.47, panelZ(0.47) + 0.025), V(0.09, 0.42, panelZ(0.42) + 0.022), V(0.094, 0.38, panelZ(0.38) + 0.02), V(0.096, 0.355, panelZ(0.355) + 0.02)],
    [0.05, 0.058, 0.06, 0.06, 0.058]);
  tail([k.clone().add(V(0.01, 0.01, -0.01)), V(0.13, 0.574, 0.0), V(0.18, 0.548, -0.085), V(0.218, 0.47, -0.15), V(0.236, 0.4, -0.18), V(0.244, 0.37, -0.19)],
    [0.05, 0.062, 0.07, 0.072, 0.072, 0.07]);
}
