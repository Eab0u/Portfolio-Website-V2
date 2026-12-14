// Body: a chunky violet desk console (profile swept along x) with a slanted control deck and a flat
// back deck. The deck holds an ice glass panel in a light violet frame with two sun dials, a glowing
// mint screen with a sun wave, and a grid of glowing buttons. Sun trims, side vents, rivets, a back hatch.
import { VIOLET, VIOLET_DEEP, VIOLET_LIGHT, ICE, SUN, SUN_DEEP, CORAL, SLOT, MINT, NIGHT, SKIRT, GLOW_ICE, GLOW_MINT, GLOW_SUN, GLOW_CORAL } from "./palette.mjs";
import { violet, glass, sunny, coral, glowMint, glowSun, glowCoral, V, ball, fan, ringAround, extrude, W, BOTTOM, LIP, CREST, BACK_Z, SLANT } from "./shared.mjs";
import { brick } from "../lib/plate.mjs";

const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
const PROFILE = [[BOTTOM, 0.34], [1.0, 0.42], [LIP.y, LIP.z], [CREST.y, CREST.z], [CREST.y, BACK_Z + 0.04], [CREST.y - 0.04, BACK_Z],
  [BOTTOM + 0.04, BACK_Z], [BOTTOM, BACK_Z + 0.04]];
const YC = 1.05, ZC = 0.03;

// A point on the glass plane: u across (x), v up the slant from its middle, lifted h off the glass.
const onDeck = (u, v, h) => V(0, LIP.y, LIP.z).addScaledVector(SLANT.up, SLANT.len * 0.5 + v).addScaledVector(SLANT.n, 0.03 + h).addScaledVector(X, u);

function dial(u, v) {
  const c = onDeck(u, v, 0.01);
  fan(sunny, ringAround(c, SLANT.n, 0.07, 10), c.clone().addScaledVector(SLANT.n, 0.025), SUN, () => SLANT.n);
  fan(violet, ringAround(c.clone().addScaledVector(SLANT.n, 0.012), SLANT.n, 0.045, 10), c.clone().addScaledVector(SLANT.n, 0.03), VIOLET_LIGHT, () => SLANT.n);
  const tip = c.clone().addScaledVector(SLANT.n, 0.032).addScaledVector(SLANT.up, 0.04).addScaledVector(X, 0.015);
  brick(coral, c.clone().addScaledVector(SLANT.n, 0.032).lerp(tip, 0.5), tip.clone().sub(c.clone().addScaledVector(SLANT.n, 0.032)).multiplyScalar(0.5), X.clone().multiplyScalar(0.01), SLANT.n.clone().multiplyScalar(0.008), CORAL);
}

export function buildBody() {
  extrude(violet, V(-W, YC, ZC), V(W, YC, ZC), PROFILE.map(([y, z]) => [y - YC, z - ZC]), VIOLET, { side: Y });
  // Glass panel in a light violet frame.
  const mid = onDeck(0, 0, 0);
  brick(violet, mid.clone().addScaledVector(SLANT.n, -0.018), X.clone().multiplyScalar(W - 0.05), SLANT.up.clone().multiplyScalar(SLANT.len * 0.45), SLANT.n.clone().multiplyScalar(0.018), VIOLET_LIGHT);
  brick(glass, mid.clone().addScaledVector(SLANT.n, -0.006), X.clone().multiplyScalar(W - 0.1), SLANT.up.clone().multiplyScalar(SLANT.len * 0.37), SLANT.n.clone().multiplyScalar(0.012), ICE);
  dial(-0.3, 0.05); dial(-0.3, -0.11);
  // Screen with a sun wave.
  brick(glowMint, onDeck(0, 0.04, 0), X.clone().multiplyScalar(0.13), SLANT.up.clone().multiplyScalar(0.075), SLANT.n.clone().multiplyScalar(0.006), GLOW_MINT);
  const wave = [[-0.11, 0], [-0.06, 0.04], [-0.01, -0.035], [0.04, 0.03], [0.1, -0.02]];
  for (let i = 0; i < wave.length - 1; i++) {
    const a = onDeck(wave[i][0], 0.04 + wave[i][1], 0.008), b = onDeck(wave[i + 1][0], 0.04 + wave[i + 1][1], 0.008);
    brick(glowMint, a.clone().lerp(b, 0.5), b.clone().sub(a).multiplyScalar(0.55), b.clone().sub(a).normalize().cross(SLANT.n).multiplyScalar(0.011), SLANT.n.clone().multiplyScalar(0.003), GLOW_ICE);
  }
  // Button grid: 2 rows of 3 glowing domes, and a long sun slider strip under the screen.
  [[GLOW_MINT, glowMint], [GLOW_SUN, glowSun], [GLOW_CORAL, glowCoral]].forEach(([set, soup], k) => {
    for (const v of [0.07, -0.06]) {
      ball(soup, onDeck(0.19 + k * 0.1, v, 0.0), 0.046, set, 0.7);
      const c = onDeck(0.19 + k * 0.1, v, -0.012);
      fan(soup, ringAround(c, SLANT.n, 0.068, 8), c.clone().addScaledVector(SLANT.n, 0.002), set, () => SLANT.n);
    }
  });
  brick(sunny, onDeck(0, -0.1, 0.004), X.clone().multiplyScalar(0.13), SLANT.up.clone().multiplyScalar(0.014), SLANT.n.clone().multiplyScalar(0.008), SUN_DEEP);
  brick(glowCoral, onDeck(0.03, -0.1, 0.014), X.clone().multiplyScalar(0.025), SLANT.up.clone().multiplyScalar(0.025), SLANT.n.clone().multiplyScalar(0.012), GLOW_CORAL);
  // Sun lip trim along the front edge, sun trim along the crest.
  brick(sunny, V(0, LIP.y - 0.01, LIP.z + 0.005), X.clone().multiplyScalar(W + 0.012), Y.clone().multiplyScalar(0.03), Z.clone().multiplyScalar(0.03), SUN);
  brick(sunny, V(0, CREST.y + 0.005, CREST.z), X.clone().multiplyScalar(W + 0.012), Y.clone().multiplyScalar(0.02), Z.clone().multiplyScalar(0.035), SUN);
  // Dark indigo skirt band around the lower body, and three coral studs on each flank.
  brick(violet, V(0, BOTTOM + 0.045, (BACK_Z + 0.345) / 2), X.clone().multiplyScalar(W + 0.008), Y.clone().multiplyScalar(0.045), Z.clone().multiplyScalar((0.345 - BACK_Z) / 2 + 0.006), SKIRT);
  for (const sx of [-1, 1]) for (const z of [-0.2, -0.12, -0.04]) ball(coral, V(sx * (W + 0.012), 1.2, z), 0.024, CORAL);
  // Mint accent stripe and two raised violet ribs on each flank, above the legs.
  for (const sx of [-1, 1]) {
    brick(glass, V(sx * (W + 0.008), 0.835, 0.02), X.clone().multiplyScalar(0.01), Y.clone().multiplyScalar(0.022), Z.clone().multiplyScalar(0.33), MINT);
    for (const z of [0.2, 0.28]) brick(violet, V(sx * (W + 0.012), 1.0, z), X.clone().multiplyScalar(0.014), Y.clone().multiplyScalar(0.12), Z.clone().multiplyScalar(0.016), VIOLET_LIGHT);
  }
  // Side vents (three slats) and corner rivets on each side; a back hatch with rivets.
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) brick(violet, V(sx * (W + 0.008), 0.9 + i * 0.07, -0.08), X.clone().multiplyScalar(0.012), Y.clone().multiplyScalar(0.018), Z.clone().multiplyScalar(0.14), SLOT);
    for (const [y, z] of [[0.86, 0.3], [0.86, -0.26], [1.26, -0.26]]) ball(sunny, V(sx * (W + 0.01), y, z), 0.025, SUN);
  }
  // Back: a dark night-violet status inset in a thin sun frame.
  brick(sunny, V(0, 1.05, BACK_Z - 0.008), X.clone().multiplyScalar(0.31), Y.clone().multiplyScalar(0.17), Z.clone().multiplyScalar(0.01), SUN);
  brick(violet, V(0, 1.05, BACK_Z - 0.014), X.clone().multiplyScalar(0.285), Y.clone().multiplyScalar(0.145), Z.clone().multiplyScalar(0.01), NIGHT);
  for (const sx of [-1, 1]) for (const y of [0.92, 1.18]) ball(sunny, V(sx * 0.26, y, BACK_Z - 0.025), 0.022, SUN);
  // Back: a sun band under the hatch and three glowing status lights on the hatch.
  brick(sunny, V(0, 0.86, BACK_Z - 0.006), X.clone().multiplyScalar(W - 0.02), Y.clone().multiplyScalar(0.022), Z.clone().multiplyScalar(0.01), SUN);
  [[glowMint, GLOW_MINT], [glowSun, GLOW_SUN], [glowCoral, GLOW_CORAL]].forEach(([soup, set], k) => ball(soup, V(-0.14 + k * 0.14, 1.08, BACK_Z - 0.03), 0.045, set, 0.8));
}
