// Monocoque: a sun-yellow nose that rises from the front wing to a crisp seam, then a coral tub
// with a flat cockpit deck, a raised engine cover behind the driver and a tapered garnet tail.
// On top: a coral cockpit collar with a sun rim and a deep-blue well, a mint helmet with a blue
// visor, a sun-lipped airbox inlet, blue cooling gills and two sun mirrors on coral stalks.
import { CORAL, CORAL_ALT, SUN, INLET, DEEP, MINT, VISOR, GARNET } from "./palette.mjs";
import { body, sunny, dark, wine, accent, loft, inlet, rod, band, fan, ball, extrude, chamfer, V, COCKPIT } from "./shared.mjs";

const UP = V(0, 1, 0), X = V(1, 0, 0);
const S = (x, hw, y0, y1) => [x, -hw, hw, y0, y1];
// Nose (sun, one flat set so the seam is crisp, no orange band) to x = 0.6, then the coral tub, cockpit deck, engine cover and tail.
const STATIONS = [S(1.66, 0.05, 0.17, 0.24), S(1.42, 0.08, 0.16, 0.3), S(1.0, 0.12, 0.15, 0.37), S(0.6, 0.17, 0.12, 0.42),
  S(0.32, 0.2, 0.1, 0.44), S(COCKPIT.x1 + 0.04, 0.21, 0.1, 0.44), S(COCKPIT.x0 - 0.02, 0.21, 0.1, 0.44),
  S(-0.34, 0.19, 0.1, 0.6), S(-0.56, 0.2, 0.1, 0.56), S(-0.86, 0.13, 0.12, 0.4), S(-1.02, 0.08, 0.15, 0.32)];
const NOSE_SEGS = 3;

function tub() {
  loft(STATIONS, (k) => (k < NOSE_SEGS ? [sunny, SUN] : (k >= 8 ? [wine, GARNET] : [body, k === 6 ? CORAL_ALT : CORAL])), { caps: true, ct: 0.07 });
}

// Collar around the cockpit opening: coral walls, a sun rim, a blue well floor just above the deck.
function cockpit() {
  const { x0, x1, hw, y } = COCKPIT;
  const rect = (x0r, x1r, h, yy) => [V(x1r, yy, h), V(x1r - 0.04, yy, h + 0.02), V(x0r + 0.04, yy, h + 0.02), V(x0r, yy, h),
    V(x0r, yy, -h), V(x0r + 0.04, yy, -h - 0.02), V(x1r - 0.04, yy, -h - 0.02), V(x1r, yy, -h)];
  const base = rect(x0 - 0.02, x1 + 0.02, hw + 0.02, y - 0.002), top = rect(x0 - 0.01, x1 + 0.01, hw + 0.01, y + 0.05);
  const inner = rect(x0 + 0.02, x1 - 0.02, hw - 0.02, y + 0.05), well = rect(x0 + 0.02, x1 - 0.02, hw - 0.02, y + 0.012);
  const c = V((x0 + x1) / 2, y, 0), out = (p) => V(p.x - c.x, 0.2, p.z);
  band(body, base, top, CORAL_ALT, out);
  band(sunny, top, inner, SUN, () => UP);
  band(dark, inner, well, DEEP, (p) => V(c.x - p.x, 0, -p.z));
  fan(dark, well, V(c.x, y + 0.012, 0), DEEP, () => UP);
}

function driver() {
  const h = V(-0.06, 0.56, 0);
  ball(accent, h, 0.12, MINT, 1.05);
  // Visor: a chamfered blue bar across the helmet front.
  extrude(dark, V(0.035, 0.58, -0.055), V(0.035, 0.58, 0.055), chamfer(0.045, 0.05, 0.012), VISOR);
  // Neck collar in coral so the helmet sits in the tub.
  extrude(body, V(-0.06, COCKPIT.y + 0.02, 0), V(-0.06, 0.48, 0), chamfer(0.15, 0.16, 0.03), CORAL_ALT);
}

// Airbox above the driver: a short coral box buried in the engine cover with a sun-lipped intake.
function airbox() {
  const st = [[-0.2, -0.075, 0.075, 0.5, 0.66], [-0.4, -0.075, 0.075, 0.5, 0.66]];
  const rings = loft(st, () => [body, CORAL_ALT], { ct: 0.03, cb: 0.01 });
  inlet(rings[0], X, 0.62, 0.07, [sunny, SUN], [dark, INLET], [dark, DEEP]);
}

// Three blue gill slots on each flank of the engine cover, and two mirrors.
function gills() {
  for (const s of [1, -1]) for (let i = 0; i < 3; i++) {
    const x = -0.6 - i * 0.08, z = s * (0.2 - ((x - 0.025 + 0.56) / -0.3) * 0.07 + 0.006);
    extrude(dark, V(x, 0.36, z), V(x - 0.05, 0.42, z), chamfer(0.018, 0.022, 0.005), INLET, { side: V(0, 0, 1) });
  }
  for (const s of [1, -1]) {
    rod(body, V(0.3, 0.42, s * 0.17), V(0.28, 0.51, s * 0.3), 0.012, CORAL, 4);
    extrude(sunny, V(0.31, 0.52, s * 0.27), V(0.31, 0.52, s * 0.37), chamfer(0.05, 0.04, 0.01), SUN);
  }
}

export function buildBody() { tub(); cockpit(); driver(); airbox(); gills(); }
