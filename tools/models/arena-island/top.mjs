// Walkable top: a Poisson scatter triangulated with Delaunay (no rings or grid showing), flat at y = 0
// with bumps under 0.03. Facet colors come from an exaggerated virtual relief lit by the shared sun, so a
// flat disc still reads as faceted ground: five steps (sunlit, light, mid, violet-leaning shadow, deep),
// meadow / moss / clover patches in the outer ring, a calm center, and darker grass at the lip and props.
import { scatterDisc, delaunay } from "../lib/delaunay.mjs";
import { S, ANG, R_GRASS, R_WALK, CLEAR, NL, UP, V, SUN, nrm, rnd, rr, noise, patchAt } from "./shared.mjs";

// Finer facets near the avatar (the play camera sees r < 3.5 constantly), a little coarser mid-ring.
const spacing = (x, z) => { const r = Math.hypot(x, z); return r < 3.5 ? 0.35 : r > 5.6 ? 0.38 : 0.42; };

export function buildTop() {
  for (let i = 0; i < NL; i++) ANG.push(((i + rr(-0.2, 0.2)) / NL) * Math.PI * 2);
  const edge = ANG.map((a) => { const r = R_GRASS + rr(-0.004, 0.004); return [Math.cos(a) * r, Math.sin(a) * r]; });
  const inner = scatterDisc(R_GRASS - 0.3, spacing, rnd, 0.42, 90000);
  const pts = [...edge, ...inner];
  // Virtual relief (color only) and the real, tiny relief (walkable: |y| <= 0.03, calmer in the middle).
  const hv = pts.map(([x, z], i) => (i < NL ? 0 : 0.16 * noise(x, z, 1.25) + rr(-0.05, 0.05)));
  const y = pts.map(([x, z], i) => {
    if (i < NL) return 0;
    const r = Math.hypot(x, z), k = r < CLEAR ? 0.06 : 0.12;
    return Math.max(-0.03, Math.min(0.03, hv[i] * k));
  });
  for (const g of S.groves) S.ao.push({ x: Math.cos(g.a) * 6.75, z: Math.sin(g.a) * 6.75, r: 0.85 });
  const counts = [0, 0, 0, 0, 0];
  for (const [a, b, c] of delaunay(pts)) {
    const P3 = [a, b, c].map((i) => V(pts[i][0], y[i], pts[i][1]));
    const vn = nrm(...[a, b, c].map((i) => V(pts[i][0], hv[i], pts[i][1])));
    if (vn.y < 0) vn.negate();
    const k = step(vn, P3);
    counts[k.i]++;
    S.top.tri(P3[0], P3[1], P3[2], k.c, UP);
  }
  S.topStats = counts;
  return ANG.map((ang, i) => V(edge[i][0], 0, edge[i][1]));
}

// Pick the facet color: sun tilt -> step, then the zone (calm center, rim shade, prop shade) and patch.
function step(vn, P3) {
  const m = V().add(P3[0]).add(P3[1]).add(P3[2]).divideScalar(3), r = Math.hypot(m.x, m.z);
  const d = vn.dot(SUN) - SUN.y;
  let i = d > 0.07 ? 0 : d > 0.0 ? 1 : d > -0.07 ? 2 : 3;
  let set = S.ground.base;
  if (r < CLEAR) {
    // Calm middle: mostly light and mid, a rare sunlit or shaded facet.
    i = d > 0.12 ? 0 : d > -0.02 ? 1 : d > -0.14 ? 2 : 3;
    const q = patchAt(m.x, m.z);
    if (q?.kind === "faint" && i > 0) i = Math.max(1, i - 1);
  } else {
    const q = patchAt(m.x, m.z);
    if (q?.kind === "meadow") { set = S.ground.meadow; i = Math.max(0, i - 1); }
    else if (q?.kind === "moss") { set = S.ground.moss; i = Math.min(3, i + (i === 2 ? 1 : 0)); }
    else if (q?.kind === "clover") set = S.ground.clover;
    if (r > R_WALK + 0.05) i = Math.min(4, i + 1);
    for (const o of S.ao) if (Math.hypot(m.x - o.x, m.z - o.z) < o.r) { i = Math.min(4, i + 1); break; }
  }
  return { i, c: set[i] };
}
