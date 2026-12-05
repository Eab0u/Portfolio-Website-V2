// A small grass base with beveled plan corners and a raised darker-grass border, seeded faceted
// tufts (a cluster planted at the tire base), and four faceted coral and sand pebbles so the slab is not a flat tile.
import { GRASS, GRASS_ALT, GRASS_DEEP, CORAL_ALT, SAND } from "./palette.mjs";
import { grass, coral, sand, band, fan, extrude, ball, rr, V, BASE, ROCKS } from "./shared.mjs";

const UP = () => V(0, 1, 0);
// Plan octagon of the base, inset by d, at height y (corners cut by 0.16).
const outline = (d, y) => {
  const { x0, x1, z0, z1 } = BASE, c = 0.16, a = x0 + d, b = x1 - d, e = z0 + d, f = z1 - d;
  return [[b, e + c], [b, f - c], [b - c, f], [a + c, f], [a, f - c], [a, e + c], [a + c, e], [b - c, e]].map(([x, z]) => V(x, y, z));
};

function slab() {
  const { y, rim } = BASE, top = y + 0.08, cx = (BASE.x0 + BASE.x1) / 2, cz = (BASE.z0 + BASE.z1) / 2;
  const away = (p) => V(p.x - cx, 0, p.z - cz), toward = (p) => V(cx - p.x, 0.2, cz - p.z);
  const O0 = outline(0, 0), O1 = outline(0, top - 0.015), O2 = outline(0.015, top), I2 = outline(rim - 0.015, top);
  const I1 = outline(rim, top - 0.015), I0 = outline(rim, y);
  band(grass, O0, O1, GRASS_DEEP, away);
  band(grass, O1, O2, GRASS_DEEP, (p) => away(p).add(V(0, 0.6, 0)));
  band(grass, O2, I2, GRASS_DEEP, UP);
  band(grass, I2, I1, GRASS_DEEP, toward);
  band(grass, I1, I0, GRASS_DEEP, toward);
  fan(grass, I0, V(cx, y, cz), GRASS, UP);
}

// A tuft: three thin leaning blades fanned from one root.
function tuft(x, z) {
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + rr(0, 1), h = rr(0.08, 0.14), lean = 0.04;
    const root = V(x, BASE.y, z), tip = V(x + Math.cos(a) * lean, BASE.y + h, z + Math.sin(a) * lean);
    extrude(grass, root, tip, [[0.02, 0], [-0.02, 0], [0, 0.015]], i % 2 ? GRASS_ALT : GRASS, { scaleB: 0.15, caps: false });
  }
}

export function buildBase() {
  slab();
  const spots = [[-0.8, 0.26], [-0.86, -0.05], [-0.66, -0.38], [-0.8, -0.95], [-0.84, 0.36], [-0.6, 0.9], [0.92, 1.0], [0.6, -0.95], [-0.87, -0.22], [0.88, 0.2]];
  for (const [x, z] of spots) tuft(x + rr(-0.03, 0.03), z + rr(-0.03, 0.03));
  for (const [x, z, r, kind] of ROCKS) ball(kind === "coral" ? coral : sand, V(x, BASE.y + r * 0.35, z), r, kind === "coral" ? CORAL_ALT : SAND, 0.6);
}
