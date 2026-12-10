// A grass base with cut plan corners and a raised darker border. In front of the stand a strip of
// pitch: mown stripes, a cream touchline, a halfway line and an arc of the centre circle, plus one
// small corner flag. No markings beyond plain lines.
import { GRASS, GRASS_DEEP, PITCH_A, PITCH_B, CREAM, SUN, GARNET } from "./palette.mjs";
import { grass, pitch, cream, sunny, garnet, band, fan, extrude, rect, V, G, BASE, PITCH_Z } from "./shared.mjs";

const UP = () => V(0, 1, 0);
const outline = (d, y) => {
  const { x0, x1, z0, z1 } = BASE, c = 0.18, a = x0 + d, b = x1 - d, e = z0 + d, f = z1 - d;
  return [[b, e + c], [b, f - c], [b - c, f], [a + c, f], [a, f - c], [a, e + c], [a + c, e], [b - c, e]].map(([x, z]) => V(x, y, z));
};

function slab() {
  const { rim, rimH } = BASE, top = G + rimH, cx = 0, cz = (BASE.z0 + BASE.z1) / 2;
  const away = (p) => V(p.x - cx, 0, p.z - cz), toward = (p) => V(cx - p.x, 0.2, cz - p.z);
  const O0 = outline(0, 0), O1 = outline(0, top - 0.015), O2 = outline(0.015, top), I2 = outline(rim - 0.015, top);
  const I1 = outline(rim, top - 0.012), I0 = outline(rim, G);
  band(grass, O0, O1, GRASS_DEEP, away);
  band(grass, O1, O2, GRASS_DEEP, (p) => away(p).add(V(0, 0.6, 0)));
  band(grass, O2, I2, GRASS_DEEP, UP);
  band(grass, I2, I1, GRASS_DEEP, toward);
  band(grass, I1, I0, GRASS_DEEP, toward);
  fan(grass, I0, V(cx, G, cz), GRASS, UP);
}

// Flat quad lying on the floor, lifted by dy.
const quad = (soup, x0, x1, z0, z1, dy, set) => {
  const y = G + dy, a = V(x0, y, z0), b = V(x1, y, z0), c = V(x1, y, z1), d = V(x0, y, z1);
  soup.lit(a, b, c, set, V(0, 1, 0)); soup.lit(a, c, d, set, V(0, 1, 0));
};

function pitchStrip() {
  const xs = BASE.x1 - BASE.rim - 0.02, z1 = BASE.z1 - BASE.rim - 0.02, w = (2 * xs) / 10;
  for (let i = 0; i < 10; i++) quad(pitch, -xs + i * w, -xs + (i + 1) * w, PITCH_Z, z1, 0.004, i % 2 ? PITCH_A : PITCH_B);
  quad(cream, -xs, xs, PITCH_Z, PITCH_Z + 0.035, 0.008, CREAM);
  quad(cream, -0.018, 0.018, PITCH_Z + 0.035, z1, 0.008, CREAM);
  // Centre circle arc: its centre sits off the base, so only the near arc shows.
  const cz = 1.62, R = 0.5, arc = (r) => Array.from({ length: 9 }, (_, i) => {
    const a = (-0.6 + (1.2 * i) / 8) - Math.PI / 2;
    return V(Math.cos(a) * r, G + 0.008, cz + Math.sin(a) * r);
  });
  const A = arc(R - 0.018), B = arc(R + 0.018);
  for (let i = 0; i < 8; i++) { cream.lit(A[i], A[i + 1], B[i + 1], CREAM, V(0, 1, 0)); cream.lit(A[i], B[i + 1], B[i], CREAM, V(0, 1, 0)); }
}

function cornerFlag(x, z) {
  extrude(sunny, V(x, G, z), V(x, G + 0.2, z), rect(0.018, 0.018), SUN, { caps: "b" });
  // A plain triangle pennant, centred on its own centroid so the end caps fan cleanly.
  const c = V(x + 0.03, G + 0.17, z), flag = [[-0.03, 0.03], [0.06, 0], [-0.03, -0.03]];
  extrude(garnet, c.clone().setZ(z - 0.005), c.clone().setZ(z + 0.005), flag, GARNET, { side: V(1, 0, 0) });
}

export function buildBase() {
  slab();
  pitchStrip();
  cornerFlag(1.52, PITCH_Z + 0.02);
}
