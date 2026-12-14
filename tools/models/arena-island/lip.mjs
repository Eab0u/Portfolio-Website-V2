// The chunky lip: a stone-block ring around the grass (blocks three segments long, lower joints between
// them), an inner curb face, a tilted faceted top, an outer bevel, then a sand wall that drips down over
// the coral earth band in a zigzag. Rings share the top's edge angles so nothing gaps.
import { S, lipRing, bridge, tilt, nrm, V, rr, NL, UP } from "./shared.mjs";

export function buildLip(edge) {
  const blockH = Array.from({ length: NL / 3 }, () => rr(0.17, 0.25));
  const h = (i) => (i % 3 === 0 ? 0.1 : blockH[Math.floor(i / 3)] + rr(-0.015, 0.015));
  const H = Array.from({ length: NL }, (_, i) => h(i));
  const inTop = lipRing(6.78, (i) => H[i] - 0.03), outTop = lipRing(7.12, (i) => H[i] - (i % 2 ? 0.01 : 0.035));
  const bevel = lipRing(7.27, (i) => H[i] - 0.15), wall = lipRing(7.29, (i) => -0.12 - (i % 3 === 1 ? 0.05 : 0));
  // Drip edge in clumps: wide shallow stretches, then runs of long drips with deep notches between.
  const clump = (i) => Math.max(0, 0.6 * Math.sin(i * 0.29 + 1.3) + 0.4 * Math.sin(i * 0.71 + 0.4));
  const drip = lipRing(7.25, (i) => -0.26 - clump(i) * (i % 2 ? 0.55 : 0.2) - rr(0, 0.05));
  const L = S.lip, side = [L[2], L[3], L[4]];
  // Each stone block gets a tone: light, mid or darker coral-peach, in a non-repeating order.
  const tone = Array.from({ length: NL / 3 }, (_, b) => [0, 1, 0, 2, 1, 0, 2, 1][(b * 5 + (b >> 2)) % 8]);
  const curb = edge.map((p, i) => V(p.x, -0.004, p.z));
  // Inner curb face: one step darker than the top so the ring reads from inside the arena.
  for (let i = 0; i < NL; i++) {
    const j = (i + 1) % NL, out = V(-curb[i].x, 0.6, -curb[i].z);
    S.rim.lit(curb[i], curb[j], inTop[j], side, out); S.rim.lit(curb[i], inTop[j], inTop[i], side, out);
  }
  // Top: near-flat facets, stepped by their tilt to the sun (sunlit, light, mid).
  for (let i = 0; i < NL; i++) {
    const j = (i + 1) % NL;
    for (const [a, b, c] of [[inTop[i], inTop[j], outTop[j]], [inTop[i], outTop[j], outTop[i]]]) {
      let n = nrm(a, b, c); if (n.y < 0) n = n.negate();
      S.rim.tri(a, b, c, L[Math.min(4, tilt(n, 0.025) + tone[Math.floor(i / 3)])], UP);
    }
  }
  bridge(S.rim, outTop, bevel, side);
  bridge(S.rim, bevel, wall, side);
  bridge(S.rim, wall, drip, side);
  return { drip, H };
}
