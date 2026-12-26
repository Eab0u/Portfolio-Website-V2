// Steamer color sets: [light, mid, shadow], every shadow from ramp() in tools/models/lib/shade.mjs.
// Sand dominates the bamboo trays (true sand albedo; a warm emissive keeps it from going olive under
// the ice fill), mint supports the lid and bar handles, coral marks the knob, and the sun lamp on top
// is the one glowing accent.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (hex, k = 1, e = 0) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid.clone(), r.shadow.clone().lerp(r.mid, e)]; };
const top = (hex) => { const r = ramp(hex); return r.mid.clone().lerp(r.light, 0.6); };

// Bamboo: true sand albedo, wall facets alternating sand and a deeper sand step, a cream lip ring
// with a darker lowest wall ring, a dark amber groove under each tray, amber slat grooves and pegs. The lighting fix lives in the material (a coral
// leaning sand emissive), not in the albedo hue.
const sandHex = (dl) => C(P.sand).offsetHSL(0, 0, dl);
export const SAND = set(P.sand, 0.7, 0);
export const SAND_DEEP = set("#d9a45e", 0.6, 0.1);
export const AMBER = set("#b9803f", 0.4, 0.2);
export const LIP = set(mix(P.sand, P.white, 0.4).lerp(C(P.sun), 0.06), 0.8, 0.1);
export const GAP = set("#a8692f", 0.3, 0.2);
export const SAND_LO = set(sandHex(-0.08), 0.5, 0);
export const SAND_DEEP_LO = set(C("#d9a45e").offsetHSL(0, 0, -0.08), 0.4, 0.1);
export const SAND_TOP = top(mix(P.sand, P.white, 0.3));
export const PEG = set(sandHex(-0.16), 0.4, 0.2);
// Mint lid: body, lighter slat ribs, a deeper rim band.
export const MINT = set(mix(P.mint, P.grass, 0.3).multiplyScalar(0.86), 0.3, 0.2);
export const MINT_RIB = set(mix(P.mint, P.white, 0.4).lerp(C(P.sun), 0.1), 0.5, 0.2);
export const MINT_DEEP = set(mix(P.mint, P.grass, 0.45).multiplyScalar(0.9), 0.4, 0.2);
export const MINT_TOP = top(mix(P.mint, P.white, 0.1));
// Deep mint bar handles, coral knob and lamp stem.
export const HANDLE = set(mix(P.mint, P.grass, 0.5).multiplyScalar(0.85), 0.5, 0.2);
export const ROPE = set(mix(P.coral, P.sun, 0.1), 0.35, 0.2);
export const ROPE_ALT = set(mix(P.coral, P.garnet, 0.2), 0.35, 0.2);
// Sun lamp: one faceted glowing sun orb.
export const LAMP = [mix(P.sun, P.white, 0.35), C(P.sun), mix(P.sun, P.coral, 0.15)];
// Steam: a vertical gradient from ice at the base (nudged toward mint so the fill cannot push it to
// denim) to off-white at the tip, t from 0 to 1 up the wisp.
const ICE = mix(P.ice, P.mint, 0.3);
export const steamSet = (t) => { const c = ICE.clone().lerp(C(P.white), t); return [c.clone().lerp(C(P.white), 0.3), c, c.clone().lerp(ICE, 0.35)]; };
// Lid top ring by the knob: mint warmed by the lamp's sun light.
export const LID_GLOW = set(mix(P.mint, P.sun, 0.4).lerp(C(P.white), 0.15), 0.5, 0.3);
// Inner dome rings warmed toward sun by the lamp: tinted copies of the mint sets, t = 0.12 to 0.2.
export const warm = (set3, t) => set3.map((c) => c.clone().lerp(C(P.sun), t));
