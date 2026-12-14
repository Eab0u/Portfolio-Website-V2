// Mail and flag: three cream envelopes poking out of the gable slot at playful angles, each with a
// coral flap line and a glowing sun seal; the garnet flag on the right wall, raised (its own node,
// pivot at the base of the arm) with a sun bolt on the wall and a sun cap on the arm tip.
import { CORAL, ICE, WHITE, BLUE_DEEP, SEAL, GARNET, GARNET_HI, GARNET_EDGE, SUN, WOOD } from "./palette.mjs";
import { cream, bird, ice, blue, glow, flag, flagPin, sunny, wood, V, ball, fan, ringAround, BOX, FLAG_PIVOT, LIFT } from "./shared.mjs";
import { brick } from "../lib/plate.mjs";

// An envelope leaning out of the slot: body soup and color, a contrast flap triangle, a round glowing seal.
function envelope(x, lean, tilt, [soup, set], [flapSoup, flapSet]) {
  const ay = V(Math.sin(lean), Math.cos(lean), 0).applyAxisAngle(V(1, 0, 0), tilt), ax = V(Math.cos(lean), -Math.sin(lean), 0).applyAxisAngle(V(1, 0, 0), tilt);
  const az = ax.clone().cross(ay).normalize(), c = V(x, 1.3, BOX.z1 - 0.01).addScaledVector(ay, 0.085);
  brick(soup, c, ax.clone().multiplyScalar(0.12), ay.clone().multiplyScalar(0.08), az.clone().multiplyScalar(0.008), set);
  const f = c.clone().addScaledVector(az, 0.01), tip = f.clone().addScaledVector(ay, -0.005);
  const L = f.clone().addScaledVector(ax, -0.11).addScaledVector(ay, 0.072), Rr = f.clone().addScaledVector(ax, 0.11).addScaledVector(ay, 0.072);
  for (const s of [1, -1]) flapSoup.lit(L, Rr, tip, flapSet, az.clone().multiplyScalar(s));
  fan(glow, ringAround(tip.clone().addScaledVector(az, 0.004), az, 0.026, 7), tip.clone().addScaledVector(az, 0.012), SEAL, () => az);
}

function flagNode() {
  const [px, PY, pz] = FLAG_PIVOT, py = PY - LIFT; // built pre-lift like the rest; the node soups are not lifted
  // Bracket from the wall to the pivot (not part of the node), with a sun bolt at the hinge.
  brick(wood, V((BOX.w + px) / 2, py, pz), V((px - BOX.w) / 2, 0, 0), V(0, 0.03, 0), V(0, 0, 0.03), WOOD);
  ball(sunny, V(px, py, pz + 0.035), 0.03, SUN, 0.8);
  // Node: a tall garnet arm, a big garnet blade toward the back with a dark edge step and a light bevel,
  // and a glowing sun bead and cap on the tip.
  brick(flag, V(px, PY + 0.34, pz), V(0.016, 0, 0), V(0, 0.35, 0), V(0, 0, 0.026), GARNET);
  brick(flag, V(px, PY + 0.6, pz - 0.17), V(0.011, 0, 0), V(0, 0.11, 0), V(0, 0, 0.175), GARNET);
  brick(flag, V(px - 0.004, PY + 0.6, pz - 0.175), V(0.012, 0, 0), V(0, 0.122, 0), V(0, 0, 0.19), GARNET_EDGE);
  for (const sx of [1, -1]) brick(flag, V(px + sx * 0.02, PY + 0.66, pz - 0.17), V(0.003, 0, 0), V(0, 0.022, 0), V(0, 0, 0.16), GARNET_HI);
  for (const sx of [1, -1]) fan(flagPin, ringAround(V(px + sx * 0.022, PY + 0.58, pz - 0.2), V(sx, 0, 0), 0.04, 8), V(px + sx * 0.028, PY + 0.58, pz - 0.2), SUN, () => V(sx, 0, 0));
  ball(flagPin, V(px, PY + 0.72, pz), 0.035, SUN);
}

export function buildMail() {
  envelope(-0.09, 0.32, 0.35, [bird, CORAL], [cream, WHITE]);
  envelope(0.09, -0.28, 0.42, [ice, ICE], [blue, BLUE_DEEP]);
  envelope(0.0, 0.04, 0.22, [cream, WHITE], [bird, CORAL]);
  flagNode();
}
