// The mint lid, wider than the trays: a deep mint lip with a light bevel, a raised deep mint ring, a
// low faceted dome with lighter rib facets and eight raised slats, a lamp-warmed top ring, a coral knob collar, and on top a
// small glowing sun orb lantern on a short coral stem.
import { MINT, MINT_RIB, MINT_DEEP, ROPE, ROPE_ALT, LAMP, LID_GLOW, warm } from "./palette.mjs";
import { mint, coral, lamp, glow, lathe, ball, extrude, circle, V, R, LID_R, LID_Y } from "./shared.mjs";
import { stack } from "../lib/plate.mjs";
import { chamfer } from "../lib/extrude.mjs";

export function buildLid() {
  const y = LID_Y, L = LID_R, ribs = (k) => (k % 2 ? MINT_RIB : MINT);
  // The two inner dome rings pick up the lamp's light: mint 12 and 20 percent toward sun (ribs a step more).
  const W = [0.12, 0.2].map((t) => [warm(MINT, t), warm(MINT, t + 0.12)]), lit = (i, k) => (i >= 8 ? W[i - 8][k % 2] : ribs(k));
  const rows = [[y - 0.012, R - 0.03], [y, L - 0.02], [y + 0.012, L], [y + 0.042, L], [y + 0.056, L - 0.03], [y + 0.068, L - 0.075],
    [y + 0.08, R - 0.06], [y + 0.095, R - 0.075], [y + 0.1, R - 0.1], [y + 0.15, R - 0.25], [y + 0.18, R - 0.4], [y + 0.19, 0.15]];
  lathe(mint, rows.slice(0, 11), (i, k) => (i < 3 ? MINT_DEEP : i === 3 ? MINT_RIB : i === 4 ? MINT : i < 7 ? MINT_DEEP : lit(i, k)));
  // The top ring and cap by the knob sit in their own mesh, warmed by a faint sun glow from the lamp.
  lathe(glow, rows.slice(10), () => LID_GLOW, "top");
  // Eight raised deep mint slats running from the ring up the dome to the knob.
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) / 8) * Math.PI * 2, d = V(Math.cos(a), 0, Math.sin(a)), at = ([yy, r], lift) => d.clone().multiplyScalar(r * 0.98).setY(yy + lift);
    const p = [at(rows[8], 0.004), at(rows[9], 0.012), at(rows[10], 0.008), at([y + 0.19, 0.13], 0.004)];
    for (let i = 0; i < 3; i++) extrude(mint, p[i], p[i + 1], chamfer(0.05, 0.026, 0.008), MINT_DEEP, { side: V(-d.z, 0, d.x), caps: i === 0 ? "a" : false });
  }
  // Knob collar, a short stem and the glowing orb.
  const OCT = Array.from({ length: 8 }, (_, i) => [Math.cos(((i + 0.5) / 8) * Math.PI * 2), Math.sin(((i + 0.5) / 8) * Math.PI * 2)]);
  const ky = y + 0.185;
  stack(coral, 0, 0, [[ky, 0.11], [ky + 0.02, 0.11], [ky + 0.035, 0.08], [ky + 0.05, 0.05]], OCT, (i) => (i === 0 ? ROPE_ALT : ROPE), false);
  extrude(coral, V(0, ky + 0.05, 0), V(0, ky + 0.1, 0), circle(0.03, 6), ROPE, { caps: false });
  stack(coral, 0, 0, [[ky + 0.1, 0.03], [ky + 0.11, 0.05], [ky + 0.12, 0.04]], OCT, () => ROPE_ALT, true);
  ball(lamp, V(0, ky + 0.18, 0), 0.075, LAMP, 1.1);
}
