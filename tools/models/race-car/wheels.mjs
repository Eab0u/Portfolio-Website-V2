// Four chunky wheels: electric blue tread with alternating facets, an ice bevel row on each tread
// edge, a night-blue sidewall with a sun ring, a sun rim dish with five coral spokes and a coral
// centre nut. Two thick sun arms (upper and lower) tie each wheel to the tub.
import { TIRE, TREAD, TREAD_ALT, TREAD_EDGE, SUN, SUN_DEEP, CORAL } from "./palette.mjs";
import { dark, sunny, body, cool, band, fan, extrude, chamfer, rect, V, FRONT, REAR } from "./shared.mjs";

const N = 12;
// Ring of radius r around the wheel axis (z) at center c, offset dz along z.
const wring = (c, r, dz, k = 0) => Array.from({ length: N }, (_, i) => {
  const a = ((i + k) / N) * Math.PI * 2;
  return V(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r, c.z + dz);
});

function wheel(c, r, w, s) {
  const h = w / 2, radial = (p) => V(p.x - c.x, p.y - c.y, 0), side = (sg) => () => V(0, 0, sg);
  const tread = [wring(c, r, -h + 0.05), wring(c, r, h - 0.05)];
  band(dark, tread[0], tread[1], TREAD, radial, (i) => (i % 2 ? TREAD_ALT : TREAD));
  for (const sg of [1, -1]) {
    const edge = wring(c, r * 0.97, sg * (h - 0.018)), face = wring(c, r * 0.9, sg * h), out = (p) => radial(p).multiplyScalar(0.6).add(V(0, 0, sg * 0.3));
    band(cool, tread[sg > 0 ? 1 : 0], edge, TREAD_EDGE, out);
    band(dark, edge, face, TIRE, out);
    const ringOut = wring(c, r * 0.84, sg * h), ringIn = wring(c, r * 0.78, sg * h), rim = wring(c, r * 0.68, sg * h);
    band(dark, face, ringOut, TIRE, side(sg));
    // Sun stripe ring only on the outer sidewall (the one people see).
    band(sg === s ? sunny : dark, ringOut, ringIn, sg === s ? SUN : TIRE, side(sg));
    band(dark, ringIn, rim, TIRE, side(sg));
    // Rim dish: a sun bevel stepping in, then a recessed dish.
    const lip = wring(c, r * 0.6, sg * (h - 0.015)), dish = wring(c, r * 0.5, sg * (h - 0.04));
    band(sunny, rim, lip, SUN, (p) => radial(p).multiplyScalar(-0.3).add(V(0, 0, sg)));
    band(sunny, lip, dish, SUN_DEEP, (p) => radial(p).multiplyScalar(-1).add(V(0, 0, sg * 0.4)));
    fan(sunny, dish, c.clone().add(V(0, 0, sg * (h - 0.04))), SUN_DEEP, side(sg));
    if (sg !== s) continue;
    // Five coral spokes and a centre nut on the outer face.
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.3, p = (k) => V(c.x + Math.cos(a) * r * k, c.y + Math.sin(a) * r * k, c.z + sg * (h - 0.03));
      extrude(body, p(0.1), p(0.56), rect(0.03, 0.035), CORAL, { side: V(0, 0, 1) });
    }
    extrude(body, c.clone().add(V(0, 0, sg * (h - 0.05))), c.clone().add(V(0, 0, sg * (h + 0.005))), chamfer(0.07, 0.07, 0.02), CORAL);
  }
}

// One thick upper and one thick lower arm from the tub (z = zi) to the hub, chunky enough to read.
function arms(W, zi, yLo, yHi, s) {
  const hub = (y) => V(W.x, y, s * (W.z - W.w / 2 + 0.02));
  for (const [y, yh] of [[yLo, W.r - 0.05], [yHi, W.r + 0.05]]) {
    extrude(sunny, V(W.x, y, s * zi), hub(yh), chamfer(0.034, 0.05, 0.01), SUN_DEEP, { side: V(0, 1, 0) });
  }
}

export function buildWheels() {
  for (const s of [1, -1]) {
    wheel(V(FRONT.x, FRONT.r, s * FRONT.z), FRONT.r, FRONT.w, s);
    wheel(V(REAR.x, REAR.r, s * REAR.z), REAR.r, REAR.w, s);
    arms(FRONT, 0.09, 0.2, 0.32, s);
    arms(REAR, 0.14, 0.18, 0.38, s);
  }
}
