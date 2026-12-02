// Tall readable pieces that break the flat top: a stepped grandstand with a red roof behind the back
// straight, a low pit building and control tower at the back of the infield, and a start gantry.
import { CREAM, STAND, TIER, TIER2, WHITE, CORAL, VIOLETP, SUNS, RED, GARNET, GLASS, SUN, POLE } from "./palette.mjs";
import { main, lamp, glow, flag, box, extrude, rect, stad, V, N, DZ, R, W, FOOT } from "./shared.mjs";
import { START } from "./top.mjs";

const alt = (a, b) => (i) => (i % 2 ? a : b);

// Grandstand: three seat tiers stepping up away from the track, a back wall, a sloped red roof on posts.
export function buildGrandstand() {
  const zf = DZ - R - FOOT - 0.03, zb = -1.8, w = 1.36;
  for (let k = 0; k < 3; k++) {
    const z0 = zf - k * 0.12, h = 0.11 * (k + 1);
    // Tiers stop at the back wall's front face (zb + 0.06) so their sides never z-fight with it.
    const zt = zb + 0.065;
    box(main, 0, -0.02, (z0 + zt) / 2, w, h + 0.02, z0 - zt, k % 2 ? TIER2 : TIER);
    box(main, 0, -0.02, z0 + 0.004, w - 0.02, h - 0.01, 0.01, GARNET); // garnet riser
    box(main, 0, h, z0 - 0.04, w - 0.04, 0.035, 0.07, k % 2 ? VIOLETP : RED);
    // Sun-yellow edge line along each tier's side, so the stair slab steps visibly from the side.
    for (const s of [-1, 1]) box(main, s * (w / 2 + 0.006), h - 0.03, (z0 + zt) / 2, 0.014, 0.03, z0 - zt + 0.004, SUNS);
  }
  box(main, 0, -0.02, zb + 0.03, w + 0.04, 0.64, 0.06, STAND);
  // Back face: a coral band and garnet fins so the wall is never one flat slab.
  box(main, 0, 0.4, zb - 0.004, w + 0.06, 0.07, 0.02, CORAL);
  // Fins stand proud of the wall (0.06) so they cast depth (0.07); a stepped garnet cornice under the roof.
  for (const x of [-0.5, -0.17, 0.17, 0.5]) box(main, x, -0.02, zb - 0.035, 0.055, 0.56, 0.07, GARNET);
  box(main, 0, 0.56, zb - 0.02, w + 0.08, 0.04, 0.06, GARNET);
  box(main, 0, 0.6, zb - 0.035, w + 0.12, 0.04, 0.09, GARNET);
  box(main, 0, 0.48, zb - 0.025, 0.26, 0.075, 0.03, SUNS); // signboard
  box(main, 0, 0.525, zb - 0.03, w + 0.07, 0.03, 0.04, SUNS); // sun trim stripe under the roof cornice
  // Lit sun windows in each bay between the fins, and a garnet trim line along the base.
  [-0.61, -0.37, -0.3, -0.04, 0.04, 0.3, 0.37, 0.61].forEach((x, k) =>
    box(lamp, x, k % 3 === 1 ? 0.16 : 0.22, zb - 0.006, 0.05, k % 3 === 1 ? 0.15 : 0.08, 0.016, [SUN, SUN, SUN]));
  box(main, 0, -0.02, zb - 0.008, w + 0.06, 0.05, 0.024, GARNET);
  extrude(main, V(0, 0.66, zb - 0.02), V(0, 0.52, zf + 0.02), rect(0.045, w + 0.12), RED, { pick: alt(GARNET, RED) });
  for (const x of [-0.62, 0, 0.62]) box(main, x, 0.1, zf + 0.06, 0.035, 0.44, 0.035, POLE);
  // Bunting under the roof's front edge, sagging between the posts (it never crosses the track).
  for (const x0 of [-0.62, 0]) for (let s = 0; s < 5; s++) {
    const t = (s + 0.5) / 5, y = 0.5 - 0.06 * 4 * t * (1 - t), z = zf + 0.08, x = x0 + 0.62 * t;
    const a = V(x - 0.05, y, z), b = V(x + 0.05, y, z), tip = V(x, y - 0.1, z);
    flag(a, b, tip, s);
  }
  // Pennants on the roof's back edge, coral, sun and off-white, streaming toward +x.
  [-0.56, 0, 0.56].forEach((x, k) => {
    const y0 = 0.66, z = zb - 0.01;
    box(main, x, y0, z, 0.024, 0.3, 0.024, POLE);
    const a = V(x, y0 + 0.3, z), b = V(x, y0 + 0.15, z), t = V(x + 0.24, y0 + 0.24, z);
    flag(a, b, t, k);
  });
}

// Low pit building along the back of the infield (doors face the back straight), so the green
// infield and the front straight stay open: off-white block, red roof slab, blue doors, and a control
// tower at the infield end with an ice glass cab, a garnet cap and a sun lamp.
export function buildPits() {
  const d = 0.2, zc = DZ - (R - W / 2 - 0.075) + 0.16;
  box(main, 0.1, -0.02, zc, 0.86, 0.15, d, CREAM);
  box(main, 0.1, 0.13, zc - 0.02, 0.94, 0.035, d + 0.08, RED);
  box(main, 0.1, 0.165, zc - 0.02, 0.94, 0.008, 0.05, SUNS); // sun stripe along the roof ridge
  for (const s of [-1, 1]) box(main, 0.1, 0.14, zc - 0.02 + s * ((d + 0.08) / 2 + 0.004), 0.95, 0.016, 0.008, WHITE);
  for (let k = 0; k < 4; k++) box(main, -0.2 + k * 0.2, 0.0, zc - d / 2, 0.14, 0.1, 0.016, VIOLETP);
  const tx = -0.56;
  box(main, tx, -0.02, zc, 0.16, 0.44, 0.16, CREAM);
  box(main, tx, 0.1, zc, 0.17, 0.04, 0.17, SUNS);
  box(glow, tx, 0.42, zc, 0.22, 0.1, 0.22, GLASS);
  box(main, tx, 0.52, zc, 0.26, 0.035, 0.26, GARNET);
  box(lamp, tx, 0.555, zc, 0.05, 0.05, 0.05, [SUN, SUN, SUN]);
  box(main, tx + 0.09, 0.535, zc, 0.014, 0.2, 0.014, POLE); // tiny coral flag on the tower cap
  flag(V(tx + 0.09, 0.73, zc), V(tx + 0.09, 0.66, zc), V(tx + 0.2, 0.7, zc), 0);
}

// Start gantry straddling the start line: two off-white posts, a red and garnet beam, sun lamps on both faces.
export function buildGantry() {
  const u = (START + 1) / N, p0 = stad(u, -W / 2 - 0.12), p1 = stad(u, W / 2 + 0.17), top = 0.6;
  box(main, p0.x, -0.02, p0.z, 0.05, top + 0.02, 0.05, POLE);
  box(main, p1.x, -0.02, p1.z, 0.05, top + 0.02, 0.05, POLE);
  const a = V(p0.x, top + 0.035, p0.z - 0.03), b = V(p1.x, top + 0.035, p1.z + 0.03);
  extrude(main, a, b, rect(0.09, 0.06), RED, { pick: alt(GARNET, RED) });
  for (let k = 0; k < 4; k++) {
    const t = 0.24 + k * 0.17, z = a.z + (b.z - a.z) * t;
    for (const s of [-1, 1]) box(lamp, a.x + s * 0.035, top + 0.01, z, 0.025, 0.05, 0.05, [SUN, SUN, SUN]);
  }
}
