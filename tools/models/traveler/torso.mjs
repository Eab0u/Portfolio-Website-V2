// Torso: an electric blue A-line coat (ten flat panels, flat front and back) flaring to a proud sun hem
// band, a sun placket with three toggles down the front, garnet pack straps over the shoulders, and a
// chunky ribbed mint scarf wrap around the neck.
import { COAT, COAT_DEEP, SUN, GARNET, MINT, MINT_RIB } from "./palette.mjs";
import { S, V, skin, fan, tube, extrude, chamfer, rect } from "./shared.mjs";

const { coat, sun, coral, mint } = S.torso;
const N = 10;
// Coat stations [y, half width, half depth], hem to neck.
const ST = [[0.2, 0.172, 0.15], [0.26, 0.16, 0.14], [0.34, 0.142, 0.122], [0.43, 0.137, 0.116], [0.485, 0.12, 0.102], [0.522, 0.086, 0.076], [0.55, 0.06, 0.055]];
const sp = (v) => Math.sign(v) * Math.abs(v) ** 0.7;
export const coatRing = (y, hx, hz, s = 1) => Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2;
  return V(hx * s * sp(Math.cos(a)), y, hz * s * sp(Math.sin(a)));
});
// Half sizes at height y (linear between stations).
export function coatAt(y) {
  for (let i = 1; i < ST.length; i++) if (y <= ST[i][0] || i === ST.length - 1) {
    const [y0, x0, z0] = ST[i - 1], [y1, x1, z1] = ST[i], t = Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
    return [x0 + (x1 - x0) * t, z0 + (z1 - z0) * t];
  }
}
// The flat front (or back) panel's depth at height y.
export const panelZ = (y, back = false) => (back ? -1 : 1) * coatAt(y)[1] * sp(Math.sin(0.4 * Math.PI));

function coatBody() {
  const rings = ST.map(([y, hx, hz]) => coatRing(y, hx, hz));
  // Side panels (the ones at the hips' corners) take a deeper blue, so the coat reads as panels.
  skin(coat, rings, COAT, { pick: (k) => (k === 0 || k === 5 ? COAT_DEEP : COAT), caps: "b" });
  // Proud sun hem band with bevelled top and bottom edges.
  const [y0, x0, z0] = ST[0];
  const hem = [[y0 - 0.02, 1.0], [y0 - 0.012, 1.045], [y0 + 0.03, 1.045], [y0 + 0.042, 0.985]].map(([y, s]) => coatRing(y, x0, z0, s));
  skin(sun, hem, SUN);
  fan(coat, hem[0], V(0, y0 - 0.02, 0), COAT_DEEP, () => V(0, -1, 0));
}

function placket() {
  // Sun strip down the flat front panel, with three toggles across it.
  const pts = [0.215, 0.3, 0.38, 0.45, 0.5].map((y) => V(0, y, panelZ(y) + 0.002));
  for (let i = 0; i < pts.length - 1; i++) extrude(sun, pts[i], pts[i + 1], rect(0.034, 0.012), SUN, { side: V(1, 0, 0), caps: i === 0 ? "a" : i === pts.length - 2 ? "b" : false });
  for (const y of [0.29, 0.36, 0.43]) {
    const z = panelZ(y) + 0.012;
    tube(sun, V(-0.026, y, z), V(0.026, y, z), 0.011, 0.011, SUN, { n: 5 });
  }
}

function straps() {
  // Garnet pack straps: down the chest beside the placket, over the shoulder, into the pack's top.
  for (const s of [1, -1]) {
    const x = 0.05 * s, path = [V(x, 0.36, panelZ(0.36) + 0.004), V(x, 0.45, panelZ(0.45) + 0.004), V(x * 1.4, 0.5, 0.06),
      V(x * 1.5, 0.51, -0.02), V(x * 1.45, 0.496, -0.085), V(x * 1.4, 0.47, -0.118)];
    for (let i = 0; i < path.length - 1; i++) extrude(coral, path[i], path[i + 1], rect(0.026, 0.012), GARNET, { side: V(1, 0, 0), caps: i === 0 ? "a" : false });
  }
}

function scarfWrap() {
  // A chunky ring around the neck, a touch lower at the front, with alternating rib facets.
  const r = (y, hx, hz) => Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2, z = Math.sin(a) * hz;
    return V(Math.cos(a) * hx, y - 0.012 * Math.sin(a), z);
  });
  const rings = [r(0.512, 0.09, 0.082), r(0.53, 0.118, 0.11), r(0.562, 0.122, 0.114), r(0.588, 0.1, 0.092), r(0.594, 0.072, 0.066)];
  skin(mint, rings, MINT, { pick: (k, seg) => ((k + seg) % 2 ? MINT_RIB : MINT) });
}

export function buildTorso() {
  coatBody();
  placket();
  straps();
  scarfWrap();
}
