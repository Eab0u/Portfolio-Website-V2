// Helpers for models that code animates and turns at runtime (avatars, vehicles), exported with writeRig.
import { Soup, nrm } from "./soup.mjs";

// A world sun baked into vertex colors would stay glued to a model that turns, so this soup steps faces
// by how much they face UP only: top faces take the light step (or the set's highlight), sides the mid,
// clear undersides the shadow. The scene's real lights add the directional shading at any heading.
export class TopSoup extends Soup {
  lit(a, b, c, set, out) {
    let n = nrm(a, b, c);
    if (out && n.dot(out) < 0) n = n.negate();
    const up = this.highlights.get(set);
    this.tri(a, b, c, up && n.y > 0.6 ? up : set[n.y > 0.42 ? 0 : n.y > -0.4 ? 1 : 2], out);
  }
}

// One TopSoup per material key for one rig node: soups(["coat", "sun"]) -> { coat, sun }.
export const soups = (keys) => Object.fromEntries(keys.map((k) => [k, new TopSoup()]));

// A node's writeRig parts: every soup that has triangles, named `${node}_${key}`, with mats[key].
export const parts = (node, set, mats) => Object.entries(set)
  .filter(([, s]) => s.tris > 0)
  .map(([k, s]) => ({ soup: s, name: `${node}_${k}`, material: mats[k] }));

// Like band() in rings.mjs, but both triangles of each quad take one step, chosen from the quad's
// diagonal normal, so curved shells do not break into a checker of light and mid triangles.
export function qband(soup, a, b, set, out, pick = () => set) {
  for (let i = 0; i < a.length; i++) {
    const j = (i + 1) % a.length, s = pick(i), o = out(a[i].clone().add(a[j]).add(b[i]).add(b[j]).multiplyScalar(0.25));
    const n = b[j].clone().sub(a[i]).cross(b[i].clone().sub(a[j])).normalize();
    if (n.dot(o) < 0) n.negate();
    const c = s[n.y > 0.42 ? 0 : n.y > -0.4 ? 1 : 2];
    soup.tri(a[i], a[j], b[j], c, o); soup.tri(a[i], b[j], b[i], c, o);
  }
}
