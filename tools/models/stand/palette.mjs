// Stand color sets: [light, mid, shadow] per family. Every shadow comes from ramp() in
// tools/models/lib/shade.mjs, never a hand-picked hex. Deep blue dominates the walls, electric
// blue and garnet share the seat bands, warm cream tiers, a violet roof and sun lamps.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

// The lit step sits partway from mid to ramp's light (k), so big sunlit faces stay saturated.
const set = (hex, k = 1) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, k), r.mid, r.shadow]; };
// Pale sets: shadow pulled back toward the mid so shade stays warm, never olive or grey.
const pale = (hex, back = 0.45) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, 0.15), r.mid, r.mid.clone().lerp(r.shadow, back)]; };

// Walls in three value bands: a light upper band, the blue token, a darker plinth. Shadow steps are
// pulled partway back to the mid so the back faces stay bright blue, never dull navy.
const wall = (hex) => { const r = ramp(hex); return [r.mid.clone().lerp(r.light, 0.3), r.mid, r.mid.clone().lerp(r.shadow, 0.55)]; };
export const WALL_HI = wall("#3f7bff");
export const WALL = wall(P.blue);
export const WALL_LOW = wall("#1f4fd0");
export const BLUE = set(P.blue, 0.3);
export const BLUE_LOW = set(mix(P.blue, P.navy, 0.2), 0.3);
// Garnet is pre-warmed toward coral so the cool fill cannot take it to near black.
export const GARNET = pale(mix(P.garnet, P.coral, 0.18), 0.6);
export const GARNET_LOW = pale(mix(P.garnet, P.coral, 0.05), 0.6);
// Cream is pre-warmed toward sun so the fill cannot pull it grey-blue.
export const CREAM = pale(mix(P.white, P.sun, 0.16));
export const CREAM_ALT = pale(mix(mix(P.white, P.sun, 0.22), P.coral, 0.06));
export const SAND = pale(mix(P.sand, P.coral, 0.16), 0.5);
// Violet is pre-warmed toward coral so it stays violet, not indigo.
export const ROOF = set(mix(P.violet, P.coral, 0.08), 0.3);
export const ROOF_HI = set("#b48cff", 0.3);
export const SUN = set(P.sun, 0.25);
export const GLOW = [C(P.sun).lerp(C(P.white), 0.3), C(P.sun), C(P.sun)];
export const GRASS = set(P.grass, 0.3);
export const GRASS_DEEP = set(mix(P.grass, P.navy, 0.28), 0.35);
export const PITCH_A = set(mix(P.grass, P.sun, 0.12), 0.3);
export const PITCH_B = set(mix(P.grass, P.mint, 0.25), 0.3);
