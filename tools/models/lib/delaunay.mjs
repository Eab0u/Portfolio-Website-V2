// Ground meshing helpers shared by model generators: a seeded Poisson-disc scatter inside a disc and a
// Delaunay triangulation (Bowyer-Watson) of 2D points. Points are [x, z] pairs; triangles come back as
// index triples. Good for faceted terrain tops that should not show ring or grid patterns.

// Keeps random candidates that sit at least spacing(x, z) from every kept point (cell = largest spacing).
export function scatterDisc(R, spacing, rnd, cell, tries = 40000) {
  const out = [], grid = new Map(), key = (i, j) => i * 4096 + j;
  for (let t = 0; t < tries; t++) {
    const a = rnd() * Math.PI * 2, r = R * Math.sqrt(rnd()), x = Math.cos(a) * r, z = Math.sin(a) * r;
    const d = spacing(x, z), gi = Math.floor(x / cell), gj = Math.floor(z / cell);
    let ok = true;
    for (let i = gi - 1; i <= gi + 1 && ok; i++) for (let j = gj - 1; j <= gj + 1 && ok; j++)
      for (const [px, pz] of grid.get(key(i, j)) ?? []) if ((px - x) ** 2 + (pz - z) ** 2 < d * d) { ok = false; break; }
    if (!ok) continue;
    out.push([x, z]);
    const k = key(gi, gj);
    grid.has(k) ? grid.get(k).push([x, z]) : grid.set(k, [[x, z]]);
  }
  return out;
}

// Bowyer-Watson: insert points one by one into a huge super triangle, re-triangulating each cavity.
// Avoid exactly cocircular input (jitter boundary rings a little); the hull is triangulated as a whole.
export function delaunay(pts) {
  const n = pts.length;
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (const [x, z] of pts) { x0 = Math.min(x0, x); z0 = Math.min(z0, z); x1 = Math.max(x1, x); z1 = Math.max(z1, z); }
  const d = Math.max(x1 - x0, z1 - z0) * 20, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const P = [...pts, [cx - d, cz - d], [cx + d, cz - d], [cx, cz + d]];
  const make = (a, b, c) => {
    const [ax, az] = P[a], [bx, bz] = P[b], [qx, qz] = P[c];
    const D = 2 * (ax * (bz - qz) + bx * (qz - az) + qx * (az - bz));
    const a2 = ax * ax + az * az, b2 = bx * bx + bz * bz, c2 = qx * qx + qz * qz;
    const ux = (a2 * (bz - qz) + b2 * (qz - az) + c2 * (az - bz)) / D, uz = (a2 * (qx - bx) + b2 * (ax - qx) + c2 * (bx - ax)) / D;
    return { a, b, c, ux, uz, r2: (ax - ux) ** 2 + (az - uz) ** 2 };
  };
  let tris = [make(n, n + 1, n + 2)];
  for (let i = 0; i < n; i++) {
    const [px, pz] = P[i], keep = [], edges = new Map();
    for (const t of tris) {
      if ((px - t.ux) ** 2 + (pz - t.uz) ** 2 >= t.r2) { keep.push(t); continue; }
      for (const [u, v] of [[t.a, t.b], [t.b, t.c], [t.c, t.a]]) {
        const k = Math.min(u, v) * 1e6 + Math.max(u, v);
        edges.has(k) ? edges.delete(k) : edges.set(k, [u, v]);
      }
    }
    for (const [u, v] of edges.values()) keep.push(make(u, v, i));
    tris = keep;
  }
  return tris.filter((t) => t.a < n && t.b < n && t.c < n).map((t) => [t.a, t.b, t.c]);
}
