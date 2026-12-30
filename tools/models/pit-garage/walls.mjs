// The shell: two gabled side walls, the back wall, the front header and three front pillars.
// Every wall has a coral plinth, an ice body with batten seams, and a paler gable above a trim line.
import { V, box, bar, prism, ice, coral, indigo, F, W, T, Z0, Z1, OPEN, under } from "./shared.mjs";
import { ICE, ICE_HI, ICE_LOW, CORAL, CORAL_HI, INDIGO, DEEP } from "./palette.mjs";

const PLINTH = F + 0.26, EAVE = 1.7;

export function buildWalls() {
  for (const s of [-1, 1]) sideWall(s);
  backWall();
  box(ice, -W, W, OPEN, 1.82, Z1 - T, Z1, ICE_LOW, "BRFLTD");
  for (const x of [-W + 0.08, 0, W - 0.08]) pillar(x);
}

function sideWall(s) {
  const o = s * W, i = s * (W - T), [a, b] = s > 0 ? [i, o] : [o, i];
  prism(ice, a, b, [[Z0, F], [Z1, F], [Z1, EAVE], [Z0, EAVE]], ICE);
  prism(ice, a, b, [[Z0, EAVE], [Z1, EAVE], [Z1, under(Z1)], [-0.12, under(-0.12)], [Z0, under(Z0)]], ICE_HI);
  // Dark lining so the bay reads as a deep opening.
  box(indigo, Math.min(i, i - s * 0.02), Math.max(i, i - s * 0.02), F, OPEN, Z0 + T, Z1 - 0.12, INDIGO, s > 0 ? "L" : "R");
  const p = o + s * 0.03;
  bar(coral, V(p, (F + PLINTH) / 2, Z0 - 0.05), V(p, (F + PLINTH) / 2, Z1 + 0.02), 0.08, PLINTH - F, CORAL, 0.02, "a");
  box(ice, Math.min(o, o + s * 0.05), Math.max(o, o + s * 0.05), EAVE - 0.035, EAVE + 0.035, Z0 - 0.02, Z1, ICE_LOW, s > 0 ? "BRFTD" : "BLFTD");
  for (const z of [Z0 + 0.03, -0.27, 0.17, Z1 - 0.03]) box(ice, Math.min(o, o + s * 0.025), Math.max(o, o + s * 0.025), PLINTH, EAVE, z - 0.03, z + 0.03, ICE_LOW, s > 0 ? "BRF" : "BLF");
}

function backWall() {
  box(ice, -W, W, F, under(Z0), Z0, Z0 + T, ICE);
  box(indigo, -W + T, W - T, F, OPEN + 0.1, Z0 + T, Z0 + T + 0.02, DEEP, "F");
  bar(coral, V(-W - 0.02, (F + PLINTH) / 2, Z0 - 0.03), V(W + 0.02, (F + PLINTH) / 2, Z0 - 0.03), PLINTH - F, 0.08, CORAL);
  for (let i = 0; i <= 6; i++) {
    const x = -W + 0.03 + (i * (W * 2 - 0.06)) / 6;
    box(ice, x - 0.03, x + 0.03, PLINTH, under(Z0) - 0.02, Z0 - 0.025, Z0, ICE_LOW, "BRL");
  }
}

// Front pillar: chamfered ice post, a coral guard at the foot with a pale cap ring.
function pillar(x) {
  bar(ice, V(x, F, Z1), V(x, 1.82, Z1), 0.2, 0.2, ICE_HI, 0.04, false);
  bar(coral, V(x, F, Z1), V(x, F + 0.34, Z1), 0.29, 0.29, CORAL, 0.05, "b");
  bar(coral, V(x, F + 0.34, Z1), V(x, F + 0.39, Z1), 0.25, 0.25, CORAL_HI, 0.04, "b");
}
