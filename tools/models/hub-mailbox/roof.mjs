// The hood: a mint barrel roof over the round top (two shingle values in bands along the length), three
// sun-yellow ribs (front, middle, back) whose shade side stays golden, a scalloped drip of tabs along
// both sides, and a round coral bird with a sun beak sitting on top.
import { MINT, MINT_ALT, MINT_ALT2, MINT_DEEP, TRIM, SUN, CORAL, SLOT } from "./palette.mjs";
import { roof, sunny, bird, V, ball, fan, BOX } from "./shared.mjs";
import { brick, arc, walls, ring } from "../lib/plate.mjs";

const { w, y1, z0, z1 } = BOX, R0 = w + 0.015, R1 = w + 0.05, ZA = z0 - 0.05, ZB = z1 + 0.06, TOP = y1 + R1;

// A half-ring shell (radius r0 to r1) from za to zb: outer arch, inner arch and the two end faces.
function shell(soup, r0, r1, za, zb, set, n = 10, alt = set) {
  const out = arc(0, y1, r1, 0, Math.PI, n), inn = arc(0, y1, r0, 0, Math.PI, n);
  for (let i = 0; i < n; i++) {
    const quad = (A, B, z0_, z1_, flip) => {
      const a = V(...A[i], z0_), b = V(...A[i + 1], z0_), c = V(...A[i + 1], z1_), d = V(...A[i], z1_), m = V((A[i][0] + A[i + 1][0]) / 2, (A[i][1] + A[i + 1][1]) / 2 - y1, 0).multiplyScalar(flip);
      soup.lit(a, b, c, set, m); soup.lit(a, c, d, set, m);
    };
    const keep = set; set = i % 2 ? alt : keep;
    quad(out, out, za, zb, 1);
    set = keep;
    quad(inn, inn, za, zb, -1);
  }
  ring(soup, out, zb, inn, zb, set, 1);
  ring(soup, out, za, inn, za, set, -1);
}

function birdie() {
  const c = V(-0.12, TOP + 0.05, -0.2);
  ball(bird, c, 0.085, CORAL, 0.85);
  const h = c.clone().add(V(0, 0.08, 0.06));
  ball(bird, h, 0.058, CORAL);
  fan(sunny, [h.clone().add(V(-0.02, 0.01, 0.045)), h.clone().add(V(0.02, 0.01, 0.045)), h.clone().add(V(0, -0.015, 0.045))],
    h.clone().add(V(0, 0, 0.1)), SUN, (p) => V(p.x - h.x, p.y - h.y, 0.4));
  for (const sx of [-1, 1]) ball(roof, h.clone().add(V(sx * 0.04, 0.015, 0.035)), 0.012, SLOT);
  for (const sx of [-1, 1]) ball(bird, c.clone().add(V(sx * 0.07, 0.01, -0.02)), 0.045, CORAL, 1.3);
  const tail = [c.clone().add(V(-0.03, 0.02, -0.06)), c.clone().add(V(0.03, 0.02, -0.06)), c.clone().add(V(0, 0.0, -0.05))];
  for (const s of [1, -1]) fan(bird, tail, c.clone().add(V(0, 0.1, -0.17)), CORAL, () => V(0, 0.5 * s, -0.5 * s));
  for (const sx of [-1, 1]) brick(sunny, V(c.x + sx * 0.03, TOP + 0.01, c.z), V(0.01, 0, 0), V(0, 0.03, 0), V(0, 0, 0.022), SUN);
}

export function buildRoof() {
  const segs = 5, L = (ZB - ZA) / segs;
  for (let s = 0; s < segs; s++) shell(roof, R0, R1, ZA + s * L, ZA + (s + 1) * L, MINT_ALT, 10, MINT_DEEP);
  for (const z of [ZA - 0.005, ZB - 0.045]) shell(sunny, R1 - 0.005, R1 + 0.03, z, z + 0.05, TRIM);
  for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) {
    const z = ZA + 0.06 + (i / 6) * (ZB - ZA - 0.12);
    brick(roof, V(sx * (R0 + 0.018), y1 - 0.025, z), V(0.018, 0, 0), V(0, 0.03, 0), V(0, 0, 0.04), i % 2 ? MINT : MINT_ALT);
  }
  birdie();
}
