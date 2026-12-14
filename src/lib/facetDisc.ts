import { BufferGeometry, Color, Float32BufferAttribute } from "three";

function rand(i: number, salt: number) {
  const x = Math.sin(i * 91.7 + salt * 57.3) * 24634.6345;
  return x - Math.floor(x);
}

// A flat-topped disc built from rings of triangles, each face colored from `shades` (light to dark) so the
// flat shading shows facets. Ring vertices are nudged a little in and out. Faces inside `centerR` use `center`.
export function facetDisc(radius: number, rings: number, segs: number, shades: string[], center: string, centerR: number, seed = 1) {
  const ringPts = (ri: number) => {
    const r = (ri / rings) * radius;
    return Array.from({ length: ri === 0 ? 1 : segs }, (_, s) => {
      const a = (s / segs) * Math.PI * 2 + (ri % 2) * (Math.PI / segs);
      const j = ri === rings || ri === 0 ? 0 : (rand(ri * 97 + s, seed) - 0.5) * 0.18;
      const rr = r + j;
      return [Math.cos(a) * rr, (rand(ri * 31 + s, seed + 3) - 0.5) * 0.06, Math.sin(a) * rr];
    });
  };
  const rs = Array.from({ length: rings + 1 }, (_, i) => ringPts(i));
  const pos: number[] = [];
  const col: number[] = [];
  const palette = shades.map((c) => new Color(c));
  const mid = new Color(center);
  let n = 0;
  const tri = (a: number[], b: number[], c: number[]) => {
    pos.push(...a, ...b, ...c);
    const cx = (a[0] + b[0] + c[0]) / 3;
    const cz = (a[2] + b[2] + c[2]) / 3;
    const k = Math.hypot(cx, cz) < centerR ? mid : palette[Math.floor(rand(n++, seed + 7) * palette.length)];
    for (let i = 0; i < 3; i++) col.push(k.r, k.g, k.b);
  };
  for (let ri = 1; ri <= rings; ri++) {
    const inner = rs[ri - 1];
    const outer = rs[ri];
    for (let s = 0; s < segs; s++) {
      const o0 = outer[s];
      const o1 = outer[(s + 1) % segs];
      const i0 = inner[ri === 1 ? 0 : s];
      const i1 = inner[ri === 1 ? 0 : (s + 1) % segs];
      tri(i0, o1, o0); // wound so the top faces up
      if (ri > 1) tri(i0, i1, o1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
