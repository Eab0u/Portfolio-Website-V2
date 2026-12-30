// Ground slab: a chamfered violet base, lavender paving on the apron, darker bay floors with sun guide
// lines, and a coral and ice kerb along the front edge.
import { V, box, quad, indigo, violet, coral, ice, sunny, F, W, Z0, Z1, SLAB, BAY } from "./shared.mjs";
import { INDIGO, INDIGO_ALT, DEEP, LAVENDER, VIOLET_ALT, CORAL, ICE_HI, SUN } from "./palette.mjs";
import { band } from "../lib/rings.mjs";

const KERB = 0.13;

export function buildBase() {
  const c = 0.33, loop = (x, z0, z1, y) => [[x - c, z1], [x, z1 - c], [x, z0 + c], [x - c, z0], [-x + c, z0], [-x, z0 + c], [-x, z1 - c], [-x + c, z1]].map(([a, b]) => V(a, y, b));
  const { x, z0, z1 } = SLAB, out = (p) => V(p.x, 0.3, p.z);
  const low = loop(x, z0, z1, 0), mid = loop(x, z0, z1, F - 0.05), top = loop(x - 0.05, z0 + 0.05, z1 - 0.05, F);
  band(indigo, low, mid, INDIGO, out);
  band(violet, mid, top, VIOLET_ALT, out);
  for (let i = 1; i < 7; i++) indigo.lit(top[0], top[i], top[i + 1], INDIGO, V(0, 1, 0));
  paving();
  bays();
  kerb();
}

// Apron and side paving: big slabs in two violet values with thin joints between them.
function paving() {
  const n = 6, x0 = -SLAB.x + 0.2, step = (SLAB.x * 2 - 0.4) / n, y = F + 0.012;
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
    const a = x0 + i * step + 0.015, b = a + step - 0.03, z = Z1 + 0.09 + j * 0.2;
    quad(violet, V(a, y, z), V(b, y, z), V(b, y, z + 0.18), V(a, y, z + 0.18), (i + j) % 2 ? LAVENDER : VIOLET_ALT, V(0, 1, 0));
  }
}

// Bay floors inside the walls, each with a pale parking pad and two guide lines running out onto the apron.
function bays() {
  for (const s of [-1, 1]) {
    const cx = s * BAY.x;
    quad(indigo, V(cx - 0.66, F + 0.012, Z0 + 0.1), V(cx + 0.66, F + 0.012, Z0 + 0.1), V(cx + 0.66, F + 0.012, Z1 + 0.08), V(cx - 0.66, F + 0.012, Z1 + 0.08), INDIGO_ALT, V(0, 1, 0));
    quad(violet, V(cx - 0.34, F + 0.02, -0.12), V(cx + 0.34, F + 0.02, -0.12), V(cx + 0.34, F + 0.02, Z1 - 0.06), V(cx - 0.34, F + 0.02, Z1 - 0.06), VIOLET_ALT, V(0, 1, 0));
    for (const e of [-1, 1]) box(sunny, cx + e * 0.42 - 0.025, cx + e * 0.42 + 0.025, F, F + 0.03, -0.2, Z1 + 0.47, SUN);
  }
  box(indigo, -W, W, F - 0.02, F + 0.006, Z0, Z1 + 0.08, DEEP, "T");
}

function kerb() {
  const n = 11, x0 = -SLAB.x + 0.36, step = (SLAB.x * 2 - 0.72) / n;
  for (let i = 0; i < n; i++) {
    const [soup, set] = i % 2 ? [ice, ICE_HI] : [coral, CORAL], a = x0 + i * step;
    box(soup, a, a + step, F - 0.01, F + 0.035, SLAB.z1 - 0.07 - KERB, SLAB.z1 - 0.07, set, i ? i < n - 1 ? "BFT" : "BFRT" : "BFLT");
  }
}
