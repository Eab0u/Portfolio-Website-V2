// Ground flora for close looks: five-petal flowers on short stems in the meadow and clover patches,
// tuft clumps in the moss patches, and flat lilac pebbles in the outer ring. The calm center gets none.
import { PETALS, HEARTS, LILAC, LEAF } from "./palette.mjs";
import { S, V, rnd, rr, CLEAR } from "./shared.mjs";
import { tuft } from "./props.mjs";

// Flower: a short stem, five cupped petals (two facets each) and a raised center; kind picks the color.
export function flower(x, z, kind, s = rr(0.12, 0.16)) {
  const pc = PETALS[kind % PETALS.length], hc = HEARTS[kind % HEARTS.length], y = s * 1.1, rot = rnd() * 6;
  const c = V(x, y, z), up = V(0, 1, 0);
  S.flora.lit(V(x - 0.012, -0.01, z), V(x + 0.012, -0.01, z), V(x, y, z), LEAF, V(0, 0, 1));
  S.flora.lit(V(x, -0.01, z - 0.012), V(x, -0.01, z + 0.012), V(x, y, z), LEAF, V(1, 0, 0));
  for (let k = 0; k < 5; k++) {
    const a = rot + (k / 5) * Math.PI * 2, w = 0.5;
    const tip = V(x + Math.cos(a) * s, y + s * 0.35, z + Math.sin(a) * s);
    const l = V(x + Math.cos(a - w) * s * 0.5, y + s * 0.08, z + Math.sin(a - w) * s * 0.5);
    const r = V(x + Math.cos(a + w) * s * 0.5, y + s * 0.08, z + Math.sin(a + w) * s * 0.5);
    S.flora.tri(c, l, tip, pc, up); S.flora.tri(c, tip, r, pc.clone().multiplyScalar(0.9), up);
  }
  const e = s * 0.28, top = V(x, y + s * 0.3, z);
  const ring = [0, 1, 2].map((i) => V(x + Math.cos(rot + i * 2.09) * e, y + s * 0.1, z + Math.sin(rot + i * 2.09) * e));
  for (let i = 0; i < 3; i++) S.flora.tri(ring[i], ring[(i + 1) % 3], top, hc, up);
}

// Flat faceted lilac pebble, half sunk.
function pebble(x, z, s) {
  const rot = rnd() * 6, pts = Array.from({ length: 5 }, (_, i) => {
    const a = rot + (i / 5) * Math.PI * 2;
    return V(x + Math.cos(a) * s * rr(0.8, 1.15), -0.01, z + Math.sin(a) * s * rr(0.7, 1.0));
  });
  const top = V(x + s * 0.15, s * 0.45, z);
  for (let i = 0; i < 5; i++) S.rock.lit(pts[i], pts[(i + 1) % 5], top, LILAC, V().subVectors(pts[i], V(x, 0, z)).setY(0.5));
}

export function buildFlora() {
  S.patches.forEach((q, n) => {
    if (q.kind === "faint") return;
    const count = q.kind === "moss" ? 5 : 12;
    for (let k = 0; k < count; k++) {
      const a = rnd() * 6.283, r = Math.sqrt(rnd()) * q.s * 0.75, x = q.x + Math.cos(a) * r, z = q.z + Math.sin(a) * r;
      if (Math.hypot(x, z) < CLEAR + 0.4 || Math.hypot(x, z) > 6.45) continue;
      if (q.kind === "moss") tuft(x, z, rr(0.18, 0.3), 5);
      else flower(x, z, q.kind === "meadow" ? [1, 0, 2][k % 3] + n : [3, 4, 0][k % 3] + n * 0);
    }
  });
  // Small groups around the outer ring between the patches: two flowers and a tuft each.
  for (let k = 0; k < 14; k++) {
    const a = k * 0.449 + 0.3 + rr(-0.08, 0.08), r = rr(4.9, 6.2), x = Math.cos(a) * r, z = Math.sin(a) * r;
    tuft(x, z, rr(0.18, 0.28), 4);
    flower(x + rr(0.15, 0.3), z + rr(-0.25, 0.25), k);
    flower(x - rr(0.15, 0.3), z + rr(-0.25, 0.25), k + 2);
  }
  for (let k = 0; k < 18; k++) {
    const a = k * 0.349 + rr(-0.1, 0.1), r = rr(5.0, 6.3);
    pebble(Math.cos(a) * r, Math.sin(a) * r, rr(0.06, 0.11));
  }
}
