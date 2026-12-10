// The violet roof slab (gently lifted toward the pitch, with a chamfered front edge and ribs on top),
// lighter violet ribs and end trims, a cream stripe, a garnet fascia with plain triangle bunting, two cream front posts, two small sun lamps on poles
// and two plain pennants on the front corners. No marks or text anywhere.
import { BLUE, GARNET, CREAM, CREAM_ALT, SUN, ROOF, ROOF_HI, GLOW } from "./palette.mjs";
import { blue, garnet, cream, sunny, roof, glow, extrude, rect, chamfer, V, TIER, box, prism } from "./shared.mjs";
import { SIDE } from "./walls.mjs";

const X = TIER.W + 0.14, ZB = -0.94, ZF = 0.34;
const yTop = (z) => 1.07 + ((z - ZB) / (ZF - 0.04 - ZB)) * 0.07;
const yBot = (z) => 1.0 + ((z - ZB) / (ZF - ZB)) * 0.06;

function slab() {
  // Chamfered front and back edges; each end steps in as a lighter violet trim so the ends catch light.
  const e = 0.06;
  prism(roof, -X + e, X - e, [[ZB + 0.03, 0.998], [ZB, 1.02], [ZB, 1.04], [ZB + 0.06, yTop(ZB + 0.06)], [ZF - 0.04, 1.14], [ZF, 1.11], [ZF, 1.06]], ROOF);
  for (const s of [-1, 1]) {
    const a = s > 0 ? X - e : -X, pts = [[ZB + 0.04, 1.003], [ZB + 0.02, 1.03], [ZB + 0.08, yTop(ZB + 0.08) - 0.02], [ZF - 0.06, 1.12], [ZF - 0.02, 1.1], [ZF - 0.02, 1.064]];
    prism(roof, a, a + e, pts, ROOF_HI);
  }
  for (const x of [-1.2, -0.6, 0, 0.6, 1.2]) {
    extrude(roof, V(x, yTop(-0.88) + 0.01, -0.88), V(x, yTop(0.24) + 0.01, 0.24), rect(0.06, 0.03), ROOF_HI, { side: V(1, 0, 0) });
  }
  extrude(cream, V(-X + e, yTop(0.27) + 0.006, 0.27), V(X - e, yTop(0.27) + 0.006, 0.27), rect(0.012, 0.045), CREAM, { side: V(0, 1, 0) });
  box(garnet, -X - 0.01, X + 0.01, 1.045, 1.118, ZF, ZF + 0.016, GARNET);
  box(garnet, -X - 0.01, X + 0.01, 0.99, 1.035, ZB - 0.016, ZB, GARNET);
}

function posts() {
  const z = 0.26, y0 = SIDE.yf + ((SIDE.zf - z) / (SIDE.zf - SIDE.zb)) * (SIDE.yb - SIDE.yf);
  for (const s of [-1, 1]) extrude(cream, V(s * (TIER.W + 0.045), y0, z), V(s * (TIER.W + 0.045), yBot(z) + 0.01, z), rect(0.05, 0.05), CREAM, { caps: false });
}

// Triangle bunting hanging from a thin cream line just in front of the fascia.
function bunting() {
  const z = ZF + 0.03, y = 1.05, cols = [[garnet, GARNET], [sunny, SUN], [blue, BLUE]];
  extrude(cream, V(-TIER.W, y, z), V(TIER.W, y, z), rect(0.01, 0.01), CREAM, { side: V(0, 1, 0) });
  const flag = [[-0.04, 0.018], [0.04, 0.018], [0, -0.042]];
  for (let i = 0; i < 15; i++) {
    const x = -TIER.W + 0.1 + i * ((2 * TIER.W - 0.2) / 14), [soup, set] = cols[i % 3];
    extrude(soup, V(x, y - 0.024, z - 0.005), V(x, y - 0.024, z + 0.005), flag, set, { side: V(1, 0, 0) });
  }
}

// A small floodlight: cream pole, cream chamfered housing tilted at the pitch, three sun cells in
// front and small glow faces on the back and sides.
function lamp(x) {
  const z = -0.66, y0 = yTop(z), c = V(x, y0 + 0.24, z + 0.02), d = V(0, -0.45, 1).normalize(), side = V(1, 0, 0);
  extrude(cream, V(x, y0, z), V(x, y0 + 0.22, z), rect(0.035, 0.035), CREAM, { caps: false });
  extrude(cream, c.clone().addScaledVector(d, -0.045), c.clone().addScaledVector(d, 0.04), chamfer(0.26, 0.14, 0.025), CREAM_ALT, { side });
  // Small glow faces on the back and both sides, so the lamp reads from every view.
  extrude(glow, c.clone().addScaledVector(d, -0.04), c.clone().addScaledVector(d, -0.056), chamfer(0.14, 0.06, 0.012), GLOW, { side, caps: "b" });
  for (const s of [-1, 1]) extrude(glow, c.clone().addScaledVector(side, s * 0.125), c.clone().addScaledVector(side, s * 0.142), rect(0.05, 0.05), GLOW, { side: d, caps: "b" });
  for (const u of [-0.076, 0, 0.076]) {
    const p = c.clone().addScaledVector(side, u);
    extrude(glow, p.clone().addScaledVector(d, 0.036), p.clone().addScaledVector(d, 0.05), chamfer(0.062, 0.09, 0.012), GLOW, { side, caps: "b" });
  }
  // Sun visor along the housing's top edge.
  const up = V().crossVectors(d, side).normalize().negate();
  const v = c.clone().addScaledVector(up, 0.075);
  extrude(sunny, v.clone().addScaledVector(d, -0.03), v.clone().addScaledVector(d, 0.07), rect(0.27, 0.014), SUN, { side });
}

function pennant(s) {
  const x = s * (X - 0.06), z = ZF - 0.08, y0 = yTop(z), [soup, set] = s < 0 ? [garnet, GARNET] : [blue, BLUE];
  extrude(cream, V(x, y0, z), V(x, y0 + 0.24, z), rect(0.022, 0.022), CREAM, { caps: "b" });
  const flag = [[-0.035, 0.035], [0.07, 0], [-0.035, -0.035]].map(([u, v]) => [u * -s, v]);
  extrude(soup, V(x - s * 0.035, y0 + 0.2, z - 0.005), V(x - s * 0.035, y0 + 0.2, z + 0.005), flag, set, { side: V(1, 0, 0) });
}

export function buildRoof() {
  slab();
  posts();
  bunting();
  for (const x of [-1.1, 1.1]) lamp(x);
  for (const s of [-1, 1]) pennant(s);
}
