// Sidepods: chunky coral pods that taper toward the tail, each with a sun-lipped blue inlet and
// two blue cooling louvres on top. Under them a night-blue floor plate with a glowing mint edge line,
// a blue diffuser with a sun-lipped tunnel, and a small mint rear light that glows.
import { CORAL, CORAL_ALT, SUN, INLET, DEEP, DEEP_ALT, MINT_LINE, GLOW } from "./palette.mjs";
import { body, sunny, dark, cool, glow, loft, inlet, extrude, chamfer, rect, V } from "./shared.mjs";

const X = V(1, 0, 0);

function sidepod(s) {
  const st = (x, z0, z1, y0, y1) => [x, s > 0 ? z0 : -z1, s > 0 ? z1 : -z0, y0, y1];
  const stations = [st(0.36, 0.15, 0.5, 0.12, 0.37), st(0.12, 0.15, 0.53, 0.1, 0.39), st(-0.22, 0.15, 0.45, 0.1, 0.35),
    st(-0.5, 0.15, 0.31, 0.1, 0.25)];
  const rings = loft(stations, (k) => [body, k === 1 ? CORAL_ALT : CORAL], { caps: "b", ct: 0.08, cb: 0.035 });
  inlet(rings[0], X, 0.66, 0.08, [sunny, SUN], [dark, INLET], [dark, DEEP]);
  // Two louvres on the pod top, raised a hair so they never z-fight.
  for (let i = 0; i < 2; i++) {
    const x = -0.02 - i * 0.12, z = s * 0.33, y = 0.378 - i * 0.014;
    extrude(dark, V(x, y, z - 0.06), V(x, y, z + 0.06), chamfer(0.022, 0.05, 0.008), INLET);
  }
}

function floor() {
  // Floor plate between the wheels, with sun edge strips along both sides.
  extrude(dark, V(0.62, 0.085, 0), V(-0.9, 0.085, 0), chamfer(0.035, 0.86, 0.01), DEEP, { side: V(0, 1, 0) });
  for (const s of [1, -1]) extrude(cool, V(0.5, 0.08, s * 0.435), V(-0.4, 0.08, s * 0.435), rect(0.026, 0.022), MINT_LINE, { side: V(0, 1, 0) });
}

// Diffuser: a blue ramp that rises toward the tail, a sun-lipped tunnel mouth and a glowing light.
function diffuser() {
  const st = [[-0.86, -0.38, 0.38, 0.06, 0.16], [-1.06, -0.38, 0.38, 0.1, 0.22], [-1.2, -0.36, 0.36, 0.15, 0.27]];
  const rings = loft(st, (k) => [dark, k ? DEEP_ALT : DEEP], { ct: 0.03, cb: 0.02 });
  // The open tail: a recessed tunnel with a sun lip, so the back never reads as a flat blue slab.
  inlet(rings[2], X.clone().negate(), 0.72, 0.1, [sunny, SUN], [dark, DEEP], [dark, DEEP_ALT]);
  extrude(glow, V(-1.2, 0.29, -0.06), V(-1.2, 0.29, 0.06), chamfer(0.05, 0.04, 0.01), GLOW);
}

export function buildPods() { sidepod(1); sidepod(-1); floor(); diffuser(); }
