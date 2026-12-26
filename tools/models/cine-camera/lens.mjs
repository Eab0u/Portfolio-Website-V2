// The lens (the hero): a sun mount ring on the body front, a night barrel with a ridged violet focus ring,
// a short electric blue hood (outer cone, rim and inner cone), a big domed ice glass and a glowing sun glint.
import { VIOLET, VIOLET_LIGHT, NIGHT, BLUE, BLUE_DEEP, SUN, GLASS, GLINT } from "./palette.mjs";
import { violet, night, sunny, blue, glass, glint, V, band, fan, ringZ, BODY, LENS_Y } from "./shared.mjs";

const N = 14, Y = LENS_Y;
const R = (z, r, k) => ringZ(z, r, N, 0, Y, k);
const radial = (p) => V(p.x, p.y - Y, 0);
const fwd = () => V(0, 0, 1), back = () => V(0, 0, -1);

// A short drum from za to zb at radius r, with flat annular faces down to radius r0 at both ends.
function drum(soup, za, zb, r, r0, set, pick) {
  const a = R(za, r), b = R(zb, r);
  band(soup, a, b, set, radial, pick);
  band(soup, R(za, r0), a, set, back);
  band(soup, b, R(zb, r0), set, fwd);
}

// A four-point star of radius r (thin waist w) centered at c, facing +z.
const star = (c, r, w) => Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 4, d = i % 2 ? w : r; return c.clone().add(V(Math.cos(a) * d, Math.sin(a) * d, 0)); });

export function buildLens() {
  const z = BODY.z1;
  drum(sunny, z - 0.01, z + 0.035, 0.175, 0.13, SUN);
  band(night, R(z + 0.035, 0.13), R(z + 0.17, 0.13), NIGHT, radial);
  drum(violet, z + 0.06, z + 0.13, 0.15, 0.13, VIOLET, (i) => (i % 2 ? VIOLET_LIGHT : VIOLET));
  // Hood: a short blue flare, a rim, and an inner cone running back down to the glass.
  const h0 = z + 0.17, h1 = z + 0.25, g = z + 0.22;
  band(blue, R(h0, 0.13), R(h1, 0.2), BLUE, (p) => V(p.x, p.y - Y, -0.3));
  band(blue, R(h1, 0.2), R(h1, 0.185), BLUE, fwd);
  band(blue, R(h1, 0.185), R(g, 0.165), BLUE_DEEP, (p) => V(-p.x, Y - p.y, 0.6));
  // Glass: a low two-step dome.
  const g1 = R(g, 0.165), g2 = R(g + 0.015, 0.1);
  band(glass, g1, g2, GLASS, (p) => V(p.x * 0.4, (p.y - Y) * 0.4, 1));
  fan(glass, g2, V(0, Y, g + 0.022), GLASS, fwd);
  // Glint: a four-point sun star on the upper left of the glass, with a small dot beside it.
  const c = V(-0.06, Y + 0.06, g + 0.026);
  fan(glint, star(c, 0.06, 0.014), c.clone().add(V(0, 0, 0.004)), GLINT, fwd);
  fan(glint, ringZ(g + 0.022, 0.013, 6, 0.012, Y + 0.098), V(0.012, Y + 0.098, g + 0.025), GLINT, fwd);
}
