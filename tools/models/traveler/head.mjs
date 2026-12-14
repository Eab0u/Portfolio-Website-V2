// Head: a round sand face framed by a coral knit hood whose crown rises into a soft peak leaning back,
// a thick cream fleece rim around the face, a big sun pompom on the peak, navy bead eyes with cream
// glints, coral cheeks and a tiny nose. Rings run around the face axis (+z) so the rim stays a clean circle.
import { KNIT, FLEECE, SKIN, EYE, BLUSH, POM, MOUTH, SUN } from "./palette.mjs";
import { S, HC, V, fan, tube, bead, ballAt } from "./shared.mjs";
import { qband as band } from "../lib/rig.mjs";

const { skin: face, coral: knit, sun: cream, violet: dark } = S.head;
const N = 10, R = [0.158, 0.15, 0.152], F = [0.146, 0.14, 0.098];
// Direction at polar angle t from the face axis and azimuth p around it (p = PI/2 is straight up).
const dir = (t, p) => V(Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t));
// The crown behind the rim is pulled up and back into a soft peak that carries the pompom.
const peak = (t, d) => Math.max(0, d.y) ** 4 * Math.min(1, Math.max(0, (t - 1.15) / 0.5));
export function hoodAt(t, p, s = 1) {
  const d = dir(t, p), k = peak(t, d);
  return V(d.x * R[0] * s, d.y * R[1] * s + 0.055 * k, d.z * R[2] * s - 0.04 * k).add(HC);
}
const faceAt = (t, p, s = 1) => { const d = dir(t, p); return V(d.x * F[0] * s, d.y * F[1] * s, d.z * F[2] * s).add(HC); };
const az = (i) => Math.PI / 2 + (i / N) * Math.PI * 2;
const ring = (f, t, s) => Array.from({ length: N }, (_, i) => f(t, az(i), s));
const out = (p) => V().subVectors(p, HC);

function hood() {
  // A bold sun knit stripe circles the hood just behind the ears (rings 3 to 4), a touch proud of the knit.
  const T = [1.06, 1.36, 1.62, 1.75, 2.0, 2.32, 2.72], STRIPE = 3;
  const rings = T.map((t, i) => ring(hoodAt, t, i === STRIPE || i === STRIPE + 1 ? 1.014 : 1));
  for (let i = 0; i < rings.length - 1; i++) band(i === STRIPE ? cream : knit, rings[i], rings[i + 1], i === STRIPE ? SUN : KNIT, out);
  fan(knit, rings[rings.length - 1], hoodAt(Math.PI, 0), KNIT, out);
  // Fleece rim: from the face surface, bulging out and forward, then tucking under the hood.
  const rim = [ring(faceAt, 0.96, 1), ring(hoodAt, 0.78, 1.085), ring(hoodAt, 0.99, 1.1), ring(hoodAt, 1.16, 0.985)];
  // The rim is a bead around the face, so faces point away from its own center line (a torus), not the head center.
  const rimOut = (q) => { const d = V().subVectors(q, HC); return V().subVectors(q, hoodAt(0.92, Math.atan2(d.y, d.x), 1)); };
  for (let i = 0; i < rim.length - 1; i++) band(cream, rim[i], rim[i + 1], FLEECE, rimOut);
  // Pompom on the peak, pushed a touch up and back.
  ballAt(cream, hoodAt(1.62, Math.PI / 2).add(V(0, 0.034, -0.012)), [0.064, 0.06, 0.064], 1, POM);
}

// The face: a shallow ten-sided dome whose edge hides behind the rim.
function faceDome() {
  const rings = [0.4, 0.75, 1.05].map((t) => ring(faceAt, t, 1));
  fan(face, rings[0], faceAt(0, 0), SKIN, out);
  for (let i = 0; i < rings.length - 1; i++) band(face, rings[i], rings[i + 1], SKIN, out);
}

// A point on the face surface at offset (x, y) from the head center, lifted along the surface normal.
function onFace(x, y, lift = 0) {
  const z = F[2] * Math.sqrt(Math.max(0, 1 - (x / F[0]) ** 2 - (y / F[1]) ** 2));
  const n = V(x / F[0] ** 2, y / F[1] ** 2, z / F[2] ** 2).normalize();
  return { p: V(x, y, z).add(HC).addScaledVector(n, lift), n };
}

function features() {
  for (const s of [1, -1]) {
    const e = onFace(0.052 * s, -0.014, -0.002);
    bead(dark, e.p, e.n, [0.022, 0.03, 0.012], EYE);
    // Glint on the sun side (+x) of both eyes, so the light reads from one direction.
    const g = onFace(0.052 * s + 0.008, -0.003, 0.009);
    bead(cream, g.p, g.n, [0.0065, 0.0065, 0.004], FLEECE);
    const c = onFace(0.074 * s, -0.04, -0.001);
    bead(knit, c.p, c.n, [0.017, 0.013, 0.004], BLUSH);
  }
  const n = onFace(0, -0.03, 0.002);
  bead(face, n.p, n.n, [0.012, 0.009, 0.01], SKIN);
  // A tiny smile: three short garnet strokes in a shallow arc under the nose.
  const m = [[-0.022, -0.054], [-0.008, -0.062], [0.008, -0.062], [0.022, -0.054]].map(([x, y]) => onFace(x, y, 0.001).p);
  for (let i = 0; i < 3; i++) tube(knit, m[i], m[i + 1], 0.0045, 0.0045, MOUTH, { n: 4 });
}

export function buildHead() {
  faceDome();
  hood();
  features();
}
