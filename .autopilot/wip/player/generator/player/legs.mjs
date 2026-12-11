// Legs in a running stride: plain ice-tinted off-white shorts legs, thick tapered six-sided sand
// thighs and shins with bevelled block knees and thick wedge calves, tapered coral socks with one sun cuff, and chunky
// violet wedge boots on a thin darker-violet sole with three small cleats.
import { SHORTS, OPENING, OPEN_SHADE, SKIN, KNEE, SOCK, CUFF, BOOT, SOLE } from "./palette.mjs";
import { pale, skin, sock, dark, glow, hair, tube, extrude, chamfer, joint, V, Z, LEGS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);

// One chunky boot scaled by k: a deep violet upper wedge (about 1.8x the sock width, grown upward so the sole
// stays put) tapering to the toe, a lighter violet sole ring proud of it, a lighter violet toe cap,
// and three dark cleat blocks under the raised boot only.
function boot(ankle, toe, k) {
  const f = V().subVectors(toe, ankle).normalize(), down = V().crossVectors(f, Z).normalize();
  const H = 0.238 * k, T = 0.62, lift = 0.05 * k - (H - 0.17 * k) / 2;
  const heel = ankle.clone().addScaledVector(f, -0.07 * k).addScaledVector(down, lift);
  // The tip centre drops so the wedge bottom stays flat while the top slopes down to the toe.
  const tip = toe.clone().addScaledVector(down, lift + (H / 2) * (1 - T));
  extrude(dark, heel, tip, chamfer(0.28 * k, H, 0.06 * k), BOOT, { side: Z, scaleB: T });
  extrude(dark, at(heel, tip, 0.8), tip.clone().addScaledVector(f, 0.012 * k), chamfer(0.2 * k, H * 0.74, 0.04 * k), SOLE, { side: Z, scaleB: 0.9 });
  const s0 = heel.clone().addScaledVector(down, H / 2 + 0.012 * k), s1 = s0.clone().add(V().subVectors(tip, heel)).addScaledVector(f, 0.012);
  extrude(dark, s0, s1, chamfer(0.3 * k, 0.04 * k, 0.012 * k), SOLE, { side: Z, scaleB: 0.72 });
  // Cleats only on a raised boot (on the planted one they would sink through the turf).
  if (toe.y > 0.5) for (const t of [0.2, 0.5, 0.78]) {
    const p = at(s0, s1, t).addScaledVector(down, 0.014 * k);
    extrude(glow, p, p.clone().addScaledVector(down, 0.022 * k), chamfer(0.13 * k, 0.05 * k, 0.012 * k), CUFF, { side: Z, scaleB: 0.85 });
  }
}

function leg({ hip, knee, ankle, toe, k }) {
  // Plain shorts leg; the last stretch is the lilac-to-coral leg opening, one continuous surface with the leg.
  // Short shorts legs, so more thigh shows and the legs separate from the hem.
  tube(pale, at(hip, knee, 0.1), at(hip, knee, 0.38), 0.21, 0.226, SHORTS, { n: 8, caps: "a" });
  tube(pale, at(hip, knee, 0.38), at(hip, knee, 0.45), 0.226, 0.224, OPENING, { n: 8, caps: "b" });
  // A violet-blue shadow ring just inside the opening, so the hem reads as a turned-in edge.
  tube(hair, at(hip, knee, 0.45), at(hip, knee, 0.47), 0.212, 0.2, OPEN_SHADE, { n: 8 });
  // Thigh in two five-sided bands that swell then taper (big flat light, mid and shade planes),
  // ending in a clear chamfered knee block one sand step darker.
  tube(skin, at(hip, knee, 0.28), knee, 0.19, 0.135, SKIN, { n: 9, side: Z });
  joint(skin, at(hip, knee, 0.94), at(knee, ankle, 0.08), 0.2, KNEE);
  // Calf: one slim continuous taper from knee to ankle (no step), then a coral sock a hair proud of it
  // with a thin sun-yellow band at its top, and a thin coral shin band as the one tertiary touch.
  const rc = (t) => 0.108 + (0.07 - 0.108) * t;
  tube(skin, at(knee, ankle, 0.04), at(knee, ankle, 0.92), rc(0.04), rc(0.92), SKIN, { n: 9, side: Z });
  tube(sock, at(knee, ankle, 0.3), at(knee, ankle, 0.33), rc(0.3) + 0.008, rc(0.33) + 0.008, SOCK, { n: 9, side: Z });
  tube(sock, at(knee, ankle, 0.56), at(knee, ankle, 0.9), rc(0.56) + 0.008, rc(0.9) + 0.008, SOCK, { n: 9, side: Z });
  tube(glow, at(knee, ankle, 0.55), at(knee, ankle, 0.58), rc(0.55) + 0.016, rc(0.58) + 0.016, CUFF, { n: 9, side: Z });
  boot(ankle, toe, k);
}

export function buildLegs() {
  leg(LEGS.left);
  leg(LEGS.right);
}
