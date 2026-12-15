// Two film reels standing on top of the body, faces toward +x and -x: chamfered pale violet discs with
// a ring of six night hex holes on each face, a sun hub with a night pin, each on a short night post.
// The back reel has a coral rim so the pair differs.
import { VIOLET_LIGHT, NIGHT, NIGHT_DEEP, SUN, CORAL } from "./palette.mjs";
import { violet, night, sunny, coral, V, turned, sideways, tube, BODY, REELS } from "./shared.mjs";
import { slab, plate, ngon, inset, walls, ring, face } from "../lib/plate.mjs";

const T = 0.035; // half thickness along x

function reel({ z, y, r }, k) {
  const m = sideways(0, y, z), v = turned(violet, m), n = turned(night, m), s = turned(sunny, m);
  const rim = k ? turned(coral, m) : v, rimSet = k ? CORAL : VIOLET_LIGHT, b = 0.014;
  const P = ngon(0, 0, r, 14, k * 0.5), I = inset(P, b);
  walls(rim, P, -T + b, T - b, rimSet);
  for (const d of [1, -1]) {
    ring(rim, P, d * (T - b), I, d * T, rimSet, d);
    face(v, I, d * T, VIOLET_LIGHT, d);
    const z0 = d > 0 ? T : -T - 0.006, z1 = d > 0 ? T + 0.006 : -T;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + k * 0.5, hr = r * 0.58;
      plate(n, ngon(Math.cos(a) * hr, Math.sin(a) * hr, r * 0.16, 6), z0, z1, NIGHT_DEEP, d > 0 ? { back: false } : { front: false });
    }
    const h0 = d > 0 ? T : -T - 0.016, h1 = d > 0 ? T + 0.016 : -T;
    slab(s, ngon(0, 0, r * 0.22, 6), h0, h1, SUN, 0.006, d);
  }
  tube(night, V(-T - 0.03, y, z), V(T + 0.03, y, z), 0.016, 0.016, NIGHT, { n: 6 });
  tube(night, V(0, BODY.y1 - 0.005, z), V(0, y - r * 0.7, z), 0.03, 0.026, NIGHT, { n: 6 });
}

export function buildReels() {
  REELS.forEach(reel);
}
