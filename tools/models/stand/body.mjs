// The stand body: three stepped cream tiers with chamfered nosings, a riser band and a row of chunky
// seats per tier (blue, garnet, blue), sand aisle stairs and a low cream rail along the front tier.
// The back and side walls live in walls.mjs.
import { BLUE, BLUE_LOW, GARNET, GARNET_LOW, CREAM, CREAM_ALT, SAND, SUN } from "./palette.mjs";
import { blue, garnet, cream, sand, sunny, extrude, rect, V, G, TIER, AISLES, box, prism, tierTop, tierFront } from "./shared.mjs";

const { W, n } = TIER;
const SEATS = [[blue, BLUE, BLUE_LOW], [garnet, GARNET, GARNET_LOW], [blue, BLUE, BLUE_LOW]];
// Seat runs between the aisles: [x0, x1] per run.
const RUNS = [[-1.38, -0.6], [-0.4, 0.4], [0.6, 1.38]];
const floorOf = (i) => (i ? tierTop(i - 1) : G);

function tier(i) {
  const zf = tierFront(i), zb = tierFront(i + 1), top = tierTop(i), c = 0.025;
  prism(cream, -W, W, [[zf, G], [zf, top - c], [zf - c, top], [zb, top], [zb, G]], i % 2 ? CREAM_ALT : CREAM);
  const [soup, , low] = SEATS[i];
  box(soup, -W, W, floorOf(i) + 0.015, top - 0.035, zf, zf + 0.014, low);
}

function seat(soup, set, x, zc, y) {
  box(soup, x - 0.062, x + 0.062, y, y + 0.05, zc - 0.06, zc + 0.07, set);
  box(soup, x - 0.062, x + 0.062, y, y + 0.15, zc - 0.1, zc - 0.06, set);
}

function seats(i) {
  const [soup, set] = SEATS[i], zc = tierFront(i) - 0.17, y = tierTop(i);
  for (const [x0, x1] of RUNS) for (let j = 0; j < 5; j++) seat(soup, set, x0 + 0.075 + j * ((x1 - x0 - 0.15) / 4), zc, y);
}

// Two half-rise steps in front of each riser at every aisle, with a sun nosing strip on each step.
function stairs(i) {
  const zf = tierFront(i), y0 = floorOf(i), h = (tierTop(i) - y0) / 2;
  for (const a of AISLES) {
    box(sand, a - 0.08, a + 0.08, y0, y0 + h, zf, zf + 0.1, SAND);
    box(sunny, a - 0.08, a + 0.08, y0 + h - 0.012, y0 + h + 0.004, zf + 0.085, zf + 0.104, SUN);
    // A flat sand pad on the grass in front of the first step.
    if (i === 0) box(sand, a - 0.1, a + 0.1, G, G + 0.006, zf + 0.1, zf + 0.2, SAND);
    // Sand aisle strip across this tier's tread, so each aisle reads as one path to the back.
    box(sand, a - 0.08, a + 0.08, tierTop(i), tierTop(i) + 0.008, tierFront(i + 1) + (i < n - 1 ? 0.1 : 0), zf - 0.02, SAND);
  }
}

function frontRail() {
  const z = tierFront(0) - 0.03, y = tierTop(0), h = 0.09;
  for (const [x0, x1] of RUNS) {
    for (const x of [x0 + 0.02, (x0 + x1) / 2, x1 - 0.02]) extrude(cream, V(x, y, z), V(x, y + h, z), rect(0.02, 0.02), CREAM, { caps: false });
    extrude(cream, V(x0, y + h, z), V(x1, y + h, z), rect(0.028, 0.028), CREAM);
  }
}

export function buildBody() {
  for (let i = 0; i < n; i++) { tier(i); seats(i); stairs(i); }
  frontRail();
}
