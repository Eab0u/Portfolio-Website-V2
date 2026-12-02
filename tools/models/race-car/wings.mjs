// Wings: a wide two-element sun front wing hung under the nose on two sun posts, closed by coral
// endplates with sun top caps; a two-element sun rear wing on a coral pylon, with tall two-tone garnet
// endplates and a sun slot gap between the elements.
import { CORAL, CORAL_ALT, SUN, SUN_DEEP, GARNET, GARNET_HI } from "./palette.mjs";
import { body, sunny, wine, extrude, chamfer, rect, V } from "./shared.mjs";

const UP = V(0, 1, 0);
// A flat element spanning z from -span to span at (x, y): chord along x, thickness along y.
const plane = (x, y, span, chord, th, set) =>
  extrude(sunny, V(x, y, -span), V(x, y, span), chamfer(th, chord, th * 0.3), set, { side: UP });
// A vertical endplate at z, from x0 to x1, between y0 and y1.
const plate = (z, x0, x1, y0, y1, th, set, soup = body) =>
  extrude(soup, V(x0, (y0 + y1) / 2, z), V(x1, (y0 + y1) / 2, z), chamfer(y1 - y0, th, 0.012), set, { side: UP });

function frontWing() {
  plane(1.53, 0.08, 0.8, 0.3, 0.04, SUN);
  plane(1.39, 0.145, 0.78, 0.15, 0.032, SUN_DEEP);
  for (const s of [1, -1]) {
    plate(s * 0.82, 1.3, 1.72, 0.04, 0.22, 0.035, CORAL);
    // Sun cap along the endplate top edge.
    extrude(sunny, V(1.32, 0.225, s * 0.82), V(1.7, 0.225, s * 0.82), rect(0.022, 0.05), SUN, { side: UP });
    // Posts from the nose underside down to the main plane.
    extrude(sunny, V(1.5, 0.09, s * 0.045), V(1.5, 0.2, s * 0.045), chamfer(0.08, 0.025, 0.008), SUN_DEEP);
  }
}

function rearWing() {
  plane(-1.17, 0.66, 0.46, 0.26, 0.045, SUN);
  plane(-1.28, 0.77, 0.46, 0.15, 0.036, SUN_DEEP);
  for (const s of [1, -1]) {
    // Garnet endplate in two values (deep lower panel, lighter upper band) under a coral top bevel.
    plate(s * 0.475, -1.06, -1.36, 0.46, 0.69, 0.035, GARNET, wine);
    plate(s * 0.475, -1.07, -1.35, 0.69, 0.86, 0.039, GARNET_HI, wine);
    extrude(body, V(-1.08, 0.865, s * 0.475), V(-1.34, 0.865, s * 0.475), chamfer(0.024, 0.05, 0.008), CORAL_ALT, { side: UP });
  }
  // Pylon from the tail up into the main element.
  extrude(body, V(-1.1, 0.24, 0), V(-1.14, 0.68, 0), chamfer(0.16, 0.04, 0.012), CORAL_ALT, { side: V(1, 0, 0) });
}

export function buildWings() { frontWing(); rearWing(); }
