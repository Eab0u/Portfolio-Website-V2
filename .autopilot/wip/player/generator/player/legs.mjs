// Legs in a running stride: plain ice-tinted off-white shorts legs, thick tapered six-sided sand
// thighs and shins with bevelled block knees and thick wedge calves, tapered coral socks with one sun cuff, and chunky
// violet wedge boots on a thin darker-violet sole with three small cleats.
import { SHORTS, OPENING, OPEN_SHADE, SKIN, KNEE, SOCK, SOCK_BAND, CUFF, BOOT, TREAD } from "./palette.mjs";
import { pale, skin, sock, dark, glow, hair, tube, extrude, chamfer, joint, V, Z, LEGS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);

// One boot scaled by k, three clear parts: a violet upper wedge (about 1.3x the sock width) that tapers
// to the toe with a flat bottom, one thin darker-violet sole slab under it, and three small flat chamfered
// dark-violet cleat blocks under the sole. The raised back boot uses the same parts, rotated toes-down by the pose.
function boot(ankle, toe, k) {
  const f = V().subVectors(toe, ankle).normalize(), down = V().crossVectors(f, Z).normalize();
  const H = 0.17 * k, T = 0.62, heel = ankle.clone().addScaledVector(f, -0.06 * k).addScaledVector(down, 0.05 * k);
  // The tip centre drops so the wedge bottom stays flat while the top slopes down to the toe.
  const tip = toe.clone().addScaledVector(f, -0.01 * k).addScaledVector(down, 0.05 * k + (H / 2) * (1 - T));
  extrude(dark, heel, tip, chamfer(0.2 * k, H, 0.045 * k), BOOT, { side: Z, scaleB: T });
  const s0 = heel.clone().addScaledVector(down, H / 2 + 0.012 * k), s1 = s0.clone().add(V().subVectors(tip, heel)).addScaledVector(f, 0.01);
  extrude(dark, s0, s1, chamfer(0.21 * k, 0.034 * k, 0.01 * k), TREAD, { side: Z, scaleB: 0.7 });
  // Cleats only on a raised boot (on the planted one they would sink through the turf).
  if (toe.y > 0.5) for (const t of [0.2, 0.5, 0.78]) {
    const p = at(s0, s1, t).addScaledVector(down, 0.01 * k);
    extrude(dark, p, p.clone().addScaledVector(down, 0.018 * k), chamfer(0.09 * k, 0.04 * k, 0.01 * k), TREAD, { side: Z, scaleB: 0.85 });
  }
}

function leg({ hip, knee, ankle, toe, k }) {
  // Plain shorts leg; the last stretch is the lilac-to-coral leg opening, one continuous surface with the leg.
  // Short shorts legs, so more thigh shows and the legs separate from the hem.
  tube(pale, at(hip, knee, 0.12), at(hip, knee, 0.28), 0.174, 0.18, SHORTS, { n: 8, caps: "a" });
  tube(pale, at(hip, knee, 0.28), at(hip, knee, 0.35), 0.18, 0.179, OPENING, { n: 8, caps: "b" });
  // A violet-blue shadow ring just inside the opening, so the hem reads as a turned-in edge.
  tube(hair, at(hip, knee, 0.35), at(hip, knee, 0.37), 0.17, 0.162, OPEN_SHADE, { n: 8 });
  // Thigh in two five-sided bands that swell then taper (big flat light, mid and shade planes),
  // ending in a clear chamfered knee block one sand step darker.
  tube(skin, at(hip, knee, 0.28), at(hip, knee, 0.6), 0.15, 0.162, SKIN, { n: 5, k: 0 });
  tube(skin, at(hip, knee, 0.6), knee, 0.162, 0.118, SKIN, { n: 5, k: 0 });
  joint(skin, at(hip, knee, 0.9), at(knee, ankle, 0.1), 0.19, KNEE);
  // Calf: a tapered wedge, deeper front to back than side to side.
  extrude(skin, knee, at(knee, ankle, 0.36), chamfer(0.2, 0.22, 0.06), SKIN, { side: Z, scaleB: 0.6 });
  // A short bare sand shin, then one long tapered coral sock (the lower half of the shin) into the boot,
  // with a single sun-yellow cuff ring at its top only, so shin and boot never merge into one sand shape.
  tube(skin, at(knee, ankle, 0.3), at(knee, ankle, 0.42), 0.108, 0.104, SKIN, { n: 6 });
  tube(sock, at(knee, ankle, 0.38), at(knee, ankle, 1.04), 0.122, 0.092, SOCK, { n: 7 });
  // A darker coral band around the middle of the sock.
  tube(sock, at(knee, ankle, 0.62), at(knee, ankle, 0.69), 0.115, 0.111, SOCK_BAND, { n: 7 });
  tube(glow, at(knee, ankle, 0.35), at(knee, ankle, 0.41), 0.134, 0.13, CUFF, { n: 7 });
  boot(ankle, toe, k);
}

export function buildLegs() {
  leg(LEGS.left);
  leg(LEGS.right);
}
