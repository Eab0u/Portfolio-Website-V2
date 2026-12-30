// Five round lamps: a ten-sided pale housing with a bevelled back, a rim, a recessed coral lens (its own
// soup, so its own mesh) and a visor hood that reaches forward over the top half.
import { V, pale, deep, sunny, lenses, bolt, LAMPS, R } from "./shared.mjs";
import { ngon, ring, face, arc } from "../lib/plate.mjs";
import { PALE, PALE_LOW, DEEP, SUN, LENS, LENS_HOT } from "./palette.mjs";

const N = 10, Z0 = -0.14, Z1 = 0.17; // housing back and front

export function buildLamps() {
  LAMPS.forEach(([x, y], i) => {
    const at = (r) => ngon(x, y, r, N), side = (p) => V(p.x - x, p.y - y, 0), inner = (p) => V(x - p.x, y - p.y, 0);
    ring(pale, at(R * 0.7), Z0, at(R), Z0 + 0.06, PALE_LOW, -1);
    ring(pale, at(R), Z0 + 0.06, at(R), Z1 - 0.02, PALE_LOW, side);
    ring(pale, at(R), Z1 - 0.02, at(R * 0.93), Z1, PALE, 1);
    ring(pale, at(R * 0.93), Z1, at(R * 0.76), Z1, PALE, 1);
    ring(deep, at(R * 0.76), Z1, at(R * 0.76), Z1 - 0.05, DEEP, inner);
    face(deep, at(R * 0.7), Z0, DEEP, -1);
    bolt(sunny, V(x, y, Z0), V(0, 0, -1), 0.045, 0.03, SUN);
    // Lens: a shallow faceted dome with a hotter middle.
    ring(lenses[i], at(R * 0.76), Z1 - 0.05, at(R * 0.42), Z1 - 0.012, LENS, 1);
    face(lenses[i], at(R * 0.42), Z1 - 0.012, LENS_HOT, 1);
    hood(x, y);
  });
}

// Visor: a curved shell over the top, longest in the middle, with inside, outside and front edge.
// Its corners sit on the housing's corners, so the two shells meet without a slit.
function hood(x, y) {
  const n = 4, a0 = 0.1 * Math.PI, a1 = 0.9 * Math.PI, A = arc(x, y, R, a0, a1, n), B = arc(x, y, R * 0.92, a0, a1, n);
  const z = (i) => Z1 - 0.02 + 0.13 * Math.sin((Math.PI * (i + 0.6)) / (n + 1.2));
  const quad = (a, b, c, d, set, out) => { pale.lit(a, b, c, set, out); pale.lit(a, c, d, set, out); };
  const p = (P, i, d) => V(P[i][0], P[i][1], d);
  for (let i = 0; i < n; i++) {
    const m = V(A[i][0] + A[i + 1][0] - 2 * x, A[i][1] + A[i + 1][1] - 2 * y, 0), b = Z1 - 0.02;
    quad(p(A, i, b), p(A, i + 1, b), p(A, i + 1, z(i + 1)), p(A, i, z(i)), PALE, m);
    quad(p(B, i, b), p(B, i + 1, b), p(B, i + 1, z(i + 1)), p(B, i, z(i)), PALE_LOW, m.clone().negate());
    quad(p(A, i, z(i)), p(A, i + 1, z(i + 1)), p(B, i + 1, z(i + 1)), p(B, i, z(i)), PALE, V(0, 0, 1));
  }
}
