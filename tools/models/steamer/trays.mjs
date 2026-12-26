// Three stacked bamboo trays of one radius, each one clear step in the outline: a thin dark sand gap
// band at the foot, a slatted wall (facets alternate sand and deep sand, with an amber slat groove on
// every second facet) tied by a thin coral lashing band at mid-height, and one wide cream lip ring
// with bevels, pinned by small dark bamboo pegs. Two chunky deep mint bar handles per tray on the lip, on one axis.
import { SAND, SAND_DEEP, SAND_LO, SAND_DEEP_LO, AMBER, LIP, GAP, PEG, HANDLE, ROPE } from "./palette.mjs";
import { sand, handles, coral, lathe, extrude, V, R, N, TRAY_H } from "./shared.mjs";
import { brick } from "../lib/plate.mjs";
import { chamfer } from "../lib/extrude.mjs";

function tray(y0, first) {
  const h = TRAY_H, L = R + 0.03;
  const rows = [[y0, R - 0.015], [y0 + 0.014, R], [y0 + 0.04, R], [y0 + h - 0.048, R], [y0 + h - 0.04, L], [y0 + h - 0.01, L], [y0 + h, R - 0.015]];
  lathe(sand, rows, (i, k) => (i === 0 ? GAP : i === 1 ? (k % 2 ? SAND_LO : SAND_DEEP_LO) : i === 2 ? (k % 2 ? SAND : SAND_DEEP) : LIP), first ? "bottom" : false);
  for (let k = 0; k < N; k += 2) {
    const a = ((k + 0.5) / N) * Math.PI * 2, n = V(Math.cos(a), 0, Math.sin(a)), t = V(-n.z, 0, n.x);
    if (k % 4 === 0) brick(sand, n.clone().multiplyScalar(L * Math.cos(Math.PI / N) + 0.004).setY(y0 + h - 0.025), n.clone().multiplyScalar(0.008), V(0, 0.011, 0), t.multiplyScalar(0.013), PEG);
    // Slat groove down the middle of the sand facet k + 1.
    const g = ((k + 2) / N) * Math.PI * 2, m = V(Math.cos(g), 0, Math.sin(g));
    brick(sand, m.clone().multiplyScalar(R * Math.cos(Math.PI / N) + 0.002).setY(y0 + (h - 0.034) / 2), m.clone().multiplyScalar(0.004), V(0, (h - 0.075) / 2, 0), V(-m.z, 0, m.x).multiplyScalar(0.014), AMBER);
  }
  // Coral lashing band around the wall at mid-height.
  const ym = y0 + 0.075;
  lathe(coral, [[ym - 0.012, R - 0.002], [ym, R + 0.013], [ym + 0.012, R - 0.002]], () => ROPE);
}

// A bar handle: two short posts out of the wall and a bar across them, chamfered so edges catch light.
function handle(a, y) {
  const n = V(Math.cos(a), 0, Math.sin(a)), t = V(-n.z, 0, n.x), prof = chamfer(0.04, 0.04, 0.011);
  const at = (s, out) => n.clone().multiplyScalar(out).addScaledVector(t, s * 0.085).setY(y);
  for (const s of [-1, 1]) extrude(handles, at(s, R + 0.01), at(s, R + 0.09), prof, HANDLE, { side: V(0, 1, 0), caps: "b" });
  extrude(handles, at(-1, R + 0.09).addScaledVector(t, -0.02), at(1, R + 0.09).addScaledVector(t, 0.02), prof, HANDLE, { side: V(0, 1, 0) });
}

export function buildTrays() {
  for (let t = 0; t < 3; t++) {
    // One axis (x) for every tray, at lip height: each preview angle sees one handle column at three quarters.
    const y0 = t * TRAY_H, a = 0;
    tray(y0, t === 0);
    handle(a, y0 + TRAY_H - 0.025); handle(a + Math.PI, y0 + TRAY_H - 0.025);
  }
}
