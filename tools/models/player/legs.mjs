// Legs in a running stride: plain ice-tinted off-white shorts legs, thick tapered six-sided sand
// thighs that widen into a knuckle knee with a faceted cap, slim calves, low tapered coral socks with a sun cuff and stripe, and chunky
// violet wedge boots with a coral toe cap, a cream sole slab (light violet when raised) and four chunky studs.
import { SHORTS, OPENING, SKIN, KNEE, SOCK, CUFF, BOOT, WAIST, SOLE } from "./palette.mjs";
import { pale, skin, sock, dark, glow, hair, tube, loft, circle, ball, extrude, chamfer, V, Z, LEGS } from "./shared.mjs";

const at = (a, b, t) => a.clone().lerp(b, t);

// One chunky boot scaled by k: a deep violet upper wedge tapering to the toe, a coral toe-cap wedge wrapping
// its front, and a flat cream sole slab (about a fifth of the boot height) under it; the raised boot also
// shows four chunky deep violet studs, two at the heel and two under the forefoot.
function boot(ankle, toe, k) {
  const f = V().subVectors(toe, ankle).normalize(), down = V().crossVectors(f, Z).normalize();
  const H = 0.238 * k, T = 0.62, lift = 0.05 * k - (H - 0.17 * k) / 2, ts = 0.2 * H, Hu = H - ts + 0.01 * k;
  const heel = ankle.clone().addScaledVector(f, -0.07 * k).addScaledVector(down, lift);
  // The upper sits on the sole; its tip centre drops so the bottom stays flat while the top slopes to the toe.
  const uh = heel.clone().addScaledVector(down, -(H - Hu) / 2);
  const ut = toe.clone().addScaledVector(down, lift - (H - Hu) / 2 + (Hu / 2) * (1 - T));
  extrude(dark, uh, ut, chamfer(0.28 * k, Hu, 0.06 * k), BOOT, { side: Z, scaleB: T });
  // Coral toe cap: a wedge a touch proud of the upper's front quarter.
  const sc = (t) => 1 - (1 - T) * t, c0 = at(uh, ut, 0.7);
  extrude(sock, c0, ut.clone().addScaledVector(f, 0.012 * k), chamfer(0.28 * k * sc(0.7) + 0.014, Hu * sc(0.7) + 0.014, 0.05 * k), SOCK, { side: Z, scaleB: T / sc(0.7) });
  // Sole slab from heel to just past the toe: cream on the planted boot, light violet on the raised one.
  const s0 = heel.clone().addScaledVector(down, H / 2 - ts / 2).addScaledVector(f, -0.01 * k);
  const s1 = s0.clone().addScaledVector(f, V().subVectors(ut, uh).dot(f) + 0.03 * k);
  const raised = toe.y > 0.5;
  extrude(raised ? dark : pale, s0, s1, chamfer(0.3 * k, ts, 0.014 * k), raised ? SOLE : WAIST, { side: Z, scaleB: 0.82 });
  // Deep violet studs only on a raised boot (on the planted one they would sink through the turf).
  if (raised) for (const t of [0.14, 0.72]) for (const s of [-1, 1]) {
    const p = at(s0, s1, t).addScaledVector(down, ts * 0.4).addScaledVector(Z, s * 0.065 * k);
    tube(dark, p, p.clone().addScaledVector(down, 0.045 * k), 0.045 * k, 0.026 * k, BOOT, { n: 4, k: 0 });
  }
}

function leg({ hip, knee, ankle, toe, k }) {
  // Plain shorts leg; the last stretch is the lilac-to-coral leg opening, one continuous surface with the leg.
  // Short shorts legs, so more thigh shows and the legs separate from the hem.
  tube(pale, at(hip, knee, 0.1), at(hip, knee, 0.38), 0.21, 0.226, SHORTS, { n: 8, caps: "a" });
  tube(pale, at(hip, knee, 0.38), at(hip, knee, 0.45), 0.226, 0.224, OPENING, { n: 8, caps: "b" });
  // Thigh, knee and calf: one continuous six-sided loft that swells, tapers, widens into a chamfered knee
  // ring, then tapers down the shin to the ankle (no overlapping knee and shin parts, so no slivers).
  const rc = (t) => 0.122 + (0.07 - 0.122) * t;
  loft(skin, [at(hip, knee, 0.28), at(hip, knee, 0.6), at(hip, knee, 0.86), knee, at(knee, ankle, 0.14), at(knee, ankle, 0.94)],
    circle(1, 6), [0.2, 0.18, 0.15, 0.146, 0.126, rc(0.94)], KNEE, { side: Z });
  // A faceted knee cap rounds the outside of the sharp bend on the kicked-up leg only.
  if (toe.y > 0.5) ball(skin, knee, 0.13, KNEE);
  // The sock starts low, so a long bare shin separates knee from boot; a sun cuff and one sun stripe on it.
  tube(sock, at(knee, ankle, 0.64), at(knee, ankle, 0.92), rc(0.64) + 0.012, rc(0.92) + 0.012, SOCK, { n: 9, side: Z });
  for (const [t0, t1] of [[0.62, 0.66], [0.75, 0.78]]) tube(glow, at(knee, ankle, t0), at(knee, ankle, t1), rc(t0) + 0.02, rc(t1) + 0.018, CUFF, { n: 9, side: Z });
  boot(ankle, toe, k);
}

export function buildLegs() {
  leg(LEGS.left);
  leg(LEGS.right);
}
