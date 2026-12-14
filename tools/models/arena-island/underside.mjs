// Underside as ONE continuous faceted taper, in the hub island's family: the sand drips fall over a
// coral earth wall (garnet lower strip, dark cracks), three teal lens patches sit in the wall's foot with
// violet rock between them, then a violet cone tapers to a three-point coral tip, bending slightly
// off-axis as it goes down. Its planes are big: 24 ridged columns with light slabs and dark crevices, and
// one strata band of uneven orange chunks with garnet between is wrapped into the taper (no separate ring).
import { EARTH, EARTH2, EARTH3, CHUNKL, CHUNKM, CHUNKD, ICET, ICETD, ICETF, VHI, VIOLET, VDARK, VLEDGE, CONE, PEACH } from "./palette.mjs";
import { S, ANG, lipRing, bodyRing, bridge, V } from "./shared.mjs";

// Taper rows [radius, y]; the strata chunks stand out on rows CK + 1 and CK + 2.
const YS = [-1.85, -2.15, -2.45, -2.85, -3.25, -3.7, -4.15, -4.95, -5.2, -5.85, -6.6, -7.05, -7.45, -8.25];
// Crease rows (inserted between the main rows) stand out a little, so each big panel splits into an upper
// and a lower facet that catch different light. CK is the first chunk row (the chunk tops start there).
const CREASE = new Set([1, 3, 5, 11]), CK = 7;
// Straight, slightly convex taper from inside the wall foot to the tip: no shoulder, no flare.
export const PROFILE = YS.map((y) => [1.6 + 5.05 * (1 - (-1.85 - y) / 6.4) ** 0.85, y]);
export const LENS_ANGLES = () => [0, 1, 2].map((k) => S.ph[0] + (k * 2 * Math.PI) / 3);
export const leanX = (y) => 0.65 * Math.max(0, (-1.85 - y) / 6.4) ** 1.5;
// Body radius at height y (for seating spikes and crystals).
export function bodyR(y) {
  for (let k = 0; k + 1 < PROFILE.length; k++) {
    const [r0, y0] = PROFILE[k], [r1, y1] = PROFILE[k + 1];
    if (y <= y0 && y >= y1) return r0 + ((y0 - y) / (y0 - y1)) * (r1 - r0);
  }
  return y > -1.85 ? 6.92 : 1.6;
}
// Three teal lenses about 60 degrees wide, 120 degrees apart.
const lens = (a) => Math.max(0, Math.cos(3 * (a - S.ph[0])));
const ang = (p) => Math.atan2(p.z, p.x);
// Orange chunks: 7 uneven chunks around the band, garnet gaps between them.
// Five chunks: [first column, last column, vertical offset]; two wide gaps show bare violet.
const CHUNKS = [[0, 3, 0.4], [5, 7, -0.35], [10, 12, 0.15], [15, 18, -0.45], [21, 22, 0.3]];
const chunk = (j) => CHUNKS.findIndex(([a, b]) => j >= a && j <= b);
const nearChunk = (j) => chunk((j + 23) % 24) >= 0 || chunk((j + 1) % 24) >= 0;

export function buildUnderside(drip) {
  const mid = lipRing(7.2, (i) => -0.62 - 0.16 * Math.sin(i * 0.21 + S.ph[2]) - 0.08 * Math.sin(i * 0.67 + S.ph[5]), 0.004);
  const wallBot = lipRing(7.17, -1.0, 0.004);
  const crack = (j) => [7, 30, 51, 77].some((c) => j === c || j === c + 1);
  bridge(S.earth, drip, mid, EARTH, (j) => (crack(j) ? EARTH3 : Math.sin(j * 0.55 + S.ph[1]) > 0.2 ? EARTH2 : EARTH));
  bridge(S.earth, mid, wallBot, EARTH3, (j) => (crack(j) ? EARTH3 : Math.sin(j * 0.4 + S.ph[3]) > 0.3 ? EARTH2 : EARTH3));
  // Teal lenses: they swell out of the wall foot; between them the wall runs straight into violet rock.
  const L = ANG.map((a) => lens(a)), isT = (j) => L[j] > 0.15;
  const lensMid = lipRing(7.17, (i) => -1.12 - 0.2 * L[i] - (i % 2 ? 0.06 * L[i] : 0)).map((p, i) => p.multiply(V(1 + (i % 2 ? 0.045 : 0.025) * L[i], 1, 1 + (i % 2 ? 0.045 : 0.025) * L[i])));
  const lensBot = lipRing(7.12, (i) => -1.2 - 0.5 * L[i] - (i % 2 ? 0.14 * L[i] : 0)); // jagged lower edge
  const soupT = (j) => (isT(j) ? S.ice : S.rock);
  const lensSet = (j, hi) => (!isT(j) ? VIOLET : [hi, ICETF, ICET][j % 3]);
  bridge(soupT, wallBot, lensMid, ICET, (j) => lensSet(j, L[j] > 0.6 ? VLEDGE : ICET));
  bridge(soupT, lensMid, lensBot, ICET, (j) => (isT(j) ? (j % 2 ? ICETD : ICETF) : VIOLET)); // deeper teal lower facets
  // The taper: 24 columns, every second one a raised ridge, with light slabs and dark crevices.
  const row = (r, y, k, f = 1) => bodyRing("taper", 24, r, y, 0.02).map((p, i) => {
    const a = ang(p), w = (1 + (k < 2 ? 0.015 : 0.045) * Math.sin(2 * a + S.ph[3] + k * 0.8)) * (i % 2 ? f : 1);
    return V(p.x * w + leanX(y), p.y, p.z * w);
  });
  // Chunk columns stand proud on rows 5 and 6 (row 6 less, so each lower face slopes into the cone) and
  // rows 4 to 6 shift up or down per chunk, so some chunks sit high on the body and some hang low.
  const lift = (i, k) => (k >= CK && k <= CK + 2 && chunk(i) >= 0 ? CHUNKS[chunk(i)][2] : 0);
  const push = (k) => (k === CK ? 1.035 : k === CK + 1 ? 1.08 : k === CK + 2 ? 1.035 : 1);
  const rows = PROFILE.map(([r, y], k) => row(r * (CREASE.has(k) ? 1.035 : 1), y, k, k < 2 ? 1.0 : k % 3 === 0 ? 1.03 : 1.06)
    .map((p, i) => (chunk(i) >= 0 ? p.multiply(V(push(k), 1, push(k))) : p).add(V(0, lift(i, k), 0))));
  // Light slabs with dark crevices, and vertical crevice lines down three columns of the upper body.
  const SLABS = [[1, 0], [6, 2], [10, 0], [15, 4], [19, 2], [3, 11], [12, 11], [20, 12], [8, 4], [13, 1], [16, 0], [9, 11], [16, 11], [14, 12], [18, 11], [12, 6], [17, 5]];
  const CREV = new Set([4, 11, 13, 15, 17, 19, 21]);
  const chunkSet = (j) => [CHUNKL, CHUNKM, CHUNKD][(j - CHUNKS[chunk(j)][0]) % 3];
  const pick = (k) => (j) => {
    if (k === CK + 1 || k === CK + 2) return chunk(j) >= 0 ? chunkSet(j) : nearChunk(j) ? EARTH3 : VDARK;
    if (k === CK + 3) return chunk(j) >= 0 ? EARTH3 : VDARK; // garnet underside of each chunk
    for (const [c, r] of SLABS) { if ((k === r || k === r + 1) && j >= c && j < c + 3) return VHI; if ((k === r || k === r + 1) && j === c + 3) return VDARK; }
    if (k < CK && CREV.has(j)) return VDARK;
    return k >= CK + 4 ? VDARK : VIOLET;
  };
  const soupK = (k) => (j) => (((k === CK + 1 || k === CK + 2) && (chunk(j) >= 0 || nearChunk(j))) || (k === CK + 3 && chunk(j) >= 0) ? S.earth : S.rock);
  bridge(S.rock, lensBot, rows[0], VIOLET, () => VDARK);
  rows.reduce((a, b, k) => (bridge(soupK(k), a, b, VIOLET, pick(k)), b));
  // Coral cone and three uneven points.
  const cone = bodyRing("tip", 12, 0.95, -9.0, 0.06).map((p) => p.setX(p.x + leanX(-9.0)));
  bridge(S.earth, rows[rows.length - 1], cone, CONE, (j) => (j % 2 ? PEACH : CONE));
  const lx = leanX(-10.5), tips = [[-10.9, 0.5], [-10.2, 2.6], [-10.5, 4.6]].map(([y, a]) => V(Math.cos(a) * 0.26 + lx, y, Math.sin(a) * 0.26));
  const out = (p) => V(p.x, -0.5, p.z), cut = [0, 4, 8, 12];
  for (let s = 0; s < 3; s++) {
    for (let i = cut[s]; i < cut[s + 1]; i++) S.earth.lit(cone[i], cone[(i + 1) % 12], tips[s], i % 2 ? PEACH : CONE, out(cone[i]));
    const b = cone[cut[s + 1] % 12];
    S.earth.lit(b, tips[s], tips[(s + 1) % 3], PEACH, out(b));
  }
  S.earth.lit(tips[0], tips[1], tips[2], CONE, V(0, -1, 0));
}
