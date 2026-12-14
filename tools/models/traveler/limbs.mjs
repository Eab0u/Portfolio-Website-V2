// Arms: a puffy blue shoulder cap, a slightly belled sleeve, a cream fleece cuff and a round mint
// mitten with a thumb. Legs: short violet trousers and chunky garnet boots with a rounded toe, a sun
// toe cap stripe, cream fleece cuffs and deep violet soles. Each limb is built hanging from its pivot.
import { COAT, MINT, MINT_RIB, FLEECE, TROUSER, GARNET, SUN } from "./palette.mjs";
import { S, J, V, loft, tube, extrude, chamfer, circle, ballAt, bead } from "./shared.mjs";

const at = (a, d, t) => a.clone().addScaledVector(d, t);
const oct = circle(1, 8, 0);

function arm(sh, s, soup) {
  // Hangs down and out about 24 degrees, a touch forward.
  const d = V(0.41 * s, -0.905, 0.1).normalize();
  // Puffy shoulder: a rounded cap swelling out of the coat, then a slightly belled sleeve.
  loft(soup.coat, [at(sh, d, -0.056), at(sh, d, -0.03), at(sh, d, 0.01), at(sh, d, 0.08), at(sh, d, 0.15)], oct, [0.024, 0.05, 0.06, 0.051, 0.055], COAT, { caps: "a" });
  // Fleece cuff: a rounded bead ring.
  loft(soup.sun, [at(sh, d, 0.14), at(sh, d, 0.152), at(sh, d, 0.172), at(sh, d, 0.182)], oct, [0.052, 0.061, 0.061, 0.05], FLEECE, { caps: false });
  // Mitten: a round faceted ball with a rib band at the wrist and a thumb toward the front.
  ballAt(soup.mint, at(sh, d, 0.222), [0.05, 0.055, 0.047], 1, MINT);
  loft(soup.mint, [at(sh, d, 0.168), at(sh, d, 0.19)], oct, [0.044, 0.047], MINT_RIB, { caps: false });
  const th = at(sh, d, 0.205).add(V(-0.02 * s, 0.0, 0.04));
  bead(soup.mint, th, V(-0.4 * s, 0.2, 1), [0.019, 0.025, 0.022], MINT);
}

function leg(hip, soup) {
  const x = hip.x;
  // Trousers from the hip (hidden under the coat) to the boot cuff.
  tube(soup.violet, hip, V(x, 0.12, 0.004), 0.054, 0.048, TROUSER, { n: 8, caps: false });
  // Boot foot: a loft from heel to a round toe; the top slopes down toward the toe.
  const ys = [[-0.052, 0.024, 0.086, 0.05], [-0.03, 0.024, 0.094, 0.054], [0.03, 0.024, 0.086, 0.056], [0.085, 0.024, 0.07, 0.05], [0.112, 0.03, 0.055, 0.034]];
  const rings = ys.map(([z, y0, y1, hw]) => V(x, (y0 + y1) / 2, z));
  const prof = (i) => { const [, y0, y1, hw] = ys[i], h = (y1 - y0) / 2, c = Math.min(h, hw) * 0.45;
    return chamfer(hw * 2, h * 2, c); };
  loft(soup.coral, rings, prof, ys.map(() => 1), GARNET, { side: V(1, 0, 0), caps: true });
  // Sun toe stripe across the front of the foot.
  loft(soup.sun, [V(x, 0.052, 0.07), V(x, 0.05, 0.088)], (i) => chamfer(0.106 - i * 0.008, 0.058 - i * 0.012, 0.012), [1, 1], SUN, { side: V(1, 0, 0), caps: false });
  // Shaft up to the cuff.
  tube(soup.coral, V(x, 0.06, -0.006), V(x, 0.128, -0.004), 0.052, 0.05, GARNET, { n: 8, caps: false });
  // Fleece cuff: a fat rounded ring.
  loft(soup.sun, [V(x, 0.112, -0.004), V(x, 0.122, -0.004), V(x, 0.142, -0.004), V(x, 0.15, -0.004)], oct, [0.05, 0.062, 0.062, 0.048], FLEECE, { caps: "b" });
  // Deep violet sole, a little wider than the boot.
  extrude(soup.violet, V(x, 0.012, -0.056), V(x, 0.012, 0.118), chamfer(0.11, 0.024, 0.008), TROUSER, { side: V(1, 0, 0), scaleB: 0.8 });
}

export function buildLimbs() {
  arm(J.armL, 1, S.armL);
  arm(J.armR, -1, S.armR);
  leg(J.legL, S.legL);
  leg(J.legR, S.legR);
}
