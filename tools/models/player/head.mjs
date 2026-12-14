// Head: a wide, round faceted sand skull (a touch wider than tall) with no face and no face hints, a soft
// rounded chin and a gently cut front, small ear nubs, under a faceted violet cap with a mint band and a short brim.
import { HEAD_SKIN, HAIR, HAIR_LIGHT, CAP_BAND, SKIN as EAR } from "./palette.mjs";
import { skin, hair, geosphere, tube, band, fan, V, Z, HEAD } from "./shared.mjs";

const R = 0.262, SY = 0.94, SZ = 1.06;
// The head tilts about 14 degrees forward (toward +x) and leans about 14 degrees toward the lead (+z) leg.
const TILT = -0.25, LEAN = 0.24, X = V(1, 0, 0), rot = (d) => d.clone().applyAxisAngle(Z, TILT).applyAxisAngle(X, LEAN);
// Jaw: below the center the skull narrows up to 9 percent, so the chin is soft and round, not pointed.
const jaw = (p) => { const t = Math.max(0, (HEAD.y - p.y) / (R * SY)), k = 1 - 0.09 * t; return V(HEAD.x + (p.x - HEAD.x) * k, p.y, HEAD.z + (p.z - HEAD.z) * k); };
// Light cuts: the front and both sides are trimmed only near the surface, so the face keeps a rounded
// front with a few broad planes instead of one flat mask. `s` scales the cuts with each shell (no z-fighting).
const plane = (p, s) => { const d = p.sub(HEAD), x = R * 0.86 * s, z = R * SZ * 0.9 * s; d.x = Math.min(d.x, x); d.z = Math.max(-z, Math.min(d.z, z)); return d.add(HEAD); };
const tilt = (p, s = 1) => rot(plane(jaw(p), s).sub(HEAD)).add(HEAD);
// A point on a shell of scale s around the head (cut planes scaled too, so shells never touch the skin).
const shell = (d, s) => tilt(HEAD.clone().add(V(d.x * R * s, d.y * R * SY * s, d.z * R * SZ * s)), s);
const out = (p) => V().subVectors(p, HEAD);

// Cap: an eight-sided faceted dome. Its lower edge is a mint band; a short violet brim juts over the brow.
function cap() {
  const ring = (lift, s) => Array.from({ length: 8 }, (_, i) => {
    const t = ((i + 0.5) / 8) * Math.PI * 2, c = Math.cos(t), y = Math.max(-0.95, Math.min(0.95, lift(c)));
    const h = Math.sqrt(1 - y * y);
    return shell(V(c * h, y, Math.sin(t) * h), s);
  });
  const edge = ring((c) => 0.02 + 0.2 * c, 1.14), low = ring((c) => 0.2 + 0.2 * c, 1.15);
  const mid = ring((c) => 0.5 + 0.12 * c, 1.14), hi = ring((c) => 0.8 + 0.04 * c, 1.11);
  band(hair, edge, low, CAP_BAND, out);
  // Two brow facets one violet step lighter, so the front of the cap catches the sun.
  band(hair, low, mid, HAIR, out, (i) => (i === 0 || i === 7 ? HAIR_LIGHT : HAIR));
  band(hair, mid, hi, HAIR, out);
  fan(hair, hi, shell(V(0, 1, 0), 1.08), HAIR, out);
  brim(edge);
}

// Brim: a short wedge from the three front edge points, thick at the band and thin at the tip, angled a touch down.
function brim(edge) {
  const fwd = rot(V(1, -0.18, 0)).normalize(), down = rot(V(0, -1, 0));
  const top = [edge[6], edge[7], edge[0], edge[1]].map((p) => p.clone().addScaledVector(down, -0.005));
  const tip = top.map((p, i) => p.clone().addScaledVector(fwd, i === 0 || i === 3 ? 0.05 : 0.11).addScaledVector(down, 0.012));
  const bot = top.map((p) => p.clone().addScaledVector(down, 0.035)), tipB = tip.map((p) => p.clone().addScaledVector(down, 0.014));
  const quad = (a, b, c, d, o) => { hair.lit(a, b, c, HAIR, o); hair.lit(a, c, d, HAIR, o); };
  for (let i = 0; i < 3; i++) {
    quad(top[i], top[i + 1], tip[i + 1], tip[i], rot(V(0.2, 1, 0)));
    quad(bot[i], bot[i + 1], tipB[i + 1], tipB[i], down);
    quad(tip[i], tip[i + 1], tipB[i + 1], tipB[i], fwd);
  }
  for (const [i, s] of [[0, -1], [3, 1]]) quad(top[i], tip[i], tipB[i], bot[i], rot(V(0, 0, s)));
}

export function buildHead() {
  // A faceted round skull, one flat skin color in three value steps, no eyes or mouth.
  geosphere(HEAD, R, 1, SY, (a, b, c, dir) => {
    const sz = (p) => V(p.x, p.y, HEAD.z + (p.z - HEAD.z) * SZ);
    skin.lit(tilt(sz(a)), tilt(sz(b)), tilt(sz(c)), HEAD_SKIN, rot(dir));
  });
  cap();
  // Small faceted ear nubs just under the cap band on each side.
  for (const s of [1, -1]) {
    const a = shell(V(-0.08, -0.1, s).normalize(), 0.86), b = shell(V(-0.1, -0.1, s).normalize(), 1.1);
    tube(skin, a, b, 0.05, 0.04, EAR, { n: 6 });
  }
}
