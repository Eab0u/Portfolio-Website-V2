// Footballer color sets: [light, mid, shadow] from ramp() in tools/models/lib/shade.mjs, never hand-picked
// shadows. A solid electric blue shirt dominates, plain ice-tinted off-white shorts and sand skin support,
// solid coral socks and violet boots and hair tie the figure together. No stripes or trim. Albedos are
// pre-compensated for the cool ice fill: blue nudged toward ice, sand toward amber, shorts tinted ice.
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";

const set = (c) => { const r = ramp(c); return [r.light, r.mid, r.shadow]; };
// ramp() with its light step swapped for a given color (ramp's light step turns blue lavender).
const setLit = (c, light) => { const r = ramp(c); return [C(light), r.mid, r.shadow]; };

// Shirt: blue nudged toward ice so the fill does not push it to indigo.
const SB = setLit(mix(P.blue, P.ice, 0.04), mix(P.blue, P.ice, 0.35));
// Its shadow step is eased most of the way back to the mid, so turned-away facets stay blue, never dark slivers.
export const SHIRT = [SB[0], SB[1], mix(SB[2], SB[1], 0.9)];
// Collar and sleeve cuffs: plain palette electric blue (#2f6bff), one value step deeper than the ice-nudged body.
const DB = ramp(P.blue);
export const DEEP = [C(P.blue), DB.mid, mix(DB.mid, DB.shadow, 0.4)];
// Hem lip and bevel: light and mid only, so the hem underside never shows dark flaps.
export const HEM = [SHIRT[0], SHIRT[1], SHIRT[1]];
// Sleeves: light and mid only, so the sleeve-to-shoulder join never shows a dark sliver.
export const SLEEVE = [SHIRT[0], SHIRT[1], SHIRT[1]];
// Side panel: a deeper blue from ramp().
const SR2 = ramp(mix(P.blue, P.navy, 0.44));
// Flat in every light, a full value step under the body, so the flanks read as their own plane.
export const SIDE = [SR2.mid, SR2.mid, SR2.mid];
// Under-arm panel: one ramp() step deeper than the side panel, eased halfway back so it stays blue.
export const UNDERARM = [mix(SR2.mid, SR2.shadow, 0.5), mix(SR2.mid, SR2.shadow, 0.5), mix(SR2.mid, SR2.shadow, 0.5)];
// Torso body: three close blue steps (half-light, mid, half-shadow), so chest, crease and back facets
// separate in value while the shirt stays one solid blue.
export const TORSO = [mix(SHIRT[0], SHIRT[1], 0.45), SHIRT[1], mix(SHIRT[1], SB[2], 0.55)];
// Grass toy ball: sun and violet patches.
// Ball: ramp() light and mid of sun yellow, with a warm amber shade (a ramp() shadow of sun lands olive).
export const BALL_SUN = [ramp(P.sun).light, C(P.sun), mix(P.sun, P.coral, 0.4)];
export const BALL_VIOLET = set(C(P.violet));
// Collar ring: plain palette blue, a touch deeper than the ice-nudged shirt.
// Hem and collar band: plain sun yellow (light and mid only), a solid trim band, no stripes.
const BAND_R = ramp(mix(P.sun, P.white, 0.12));
export const BAND = [BAND_R.light, BAND_R.mid, BAND_R.mid];
// Shorts: warm cream off-white (neutral off-white goes grey under the ice fill), pre-warmed a touch toward
// sand. ramp() light and mid; the shade is ramp() of an ice-lilac tint so lit it reads pale lilac, not mauve.
const SV = mix(P.white, P.sand, 0.14).lerp(C(P.coral), 0.04), SR = ramp(SV);
const shortsShade = ramp(mix(SV, P.ice, 0.18).lerp(C(P.violet), 0.07)).mid.clone();
export const SHORTS = [mix(SR.light, SV, 0.6).multiplyScalar(0.88), SV, shortsShade];
// Waistband: a thin brighter cream line just under the shirt hem.
export const WAIST = [SR.light, SR.light, SV];
// Leg openings: a darker cream step from ramp() of the shorts color (no lilac or violet piping).
export const OPENING = [SR.mid, mix(SR.mid, SR.shadow, 0.3), mix(SR.mid, SR.shadow, 0.5)];
// Skin: sand in the sun, a sand-to-amber mid, and a deeper amber shade from ramp() (no pink or salmon).
const AMBER = mix(P.sand, P.coral, 0.3).multiplyScalar(0.96);
// Shade step: ramp() of a sun-warmed sand, eased a third toward amber, so shaded skin stays orange-tan
// under the cool fill (a rose shade lit up salmon pink).
const TAN = mix(ramp(mix(P.sand, P.sun, 0.2)).shadow, AMBER, 0.3);
export const SKIN = [ramp(mix(P.sand, P.coral, 0.1)).light, AMBER, TAN];
// Head: the same sand and amber, a touch lighter so the dome reads as one warm form.
export const HEAD_SKIN = [mix(P.sand, P.coral, 0.12), mix(P.sand, P.coral, 0.22), AMBER];
// Socks: one solid coral, pre-shifted toward garnet in every step (plain coral lands brick under the fill).
export const SOCK = [mix(P.coral, P.garnet, 0.06).lerp(C(P.white), 0.12),
  mix(P.coral, P.garnet, 0.26).lerp(C(P.violet), 0.06), mix(P.coral, P.garnet, 0.5).lerp(C(P.violet), 0.06)];
// Thumb wedge: one sand step lighter at the top so the fist reads as a hand, not a block.
export const KNUCKLE = [mix(SKIN[0], P.white, 0.15), SKIN[0], SKIN[1]];
// Knee block: the same sand as the leg, so it reads as a bevel, not a stuck-on cap.
export const KNEE = SKIN;
// Hair: saturated violet in light, deep blue-violet only in the darkest step; boots violet with lighter toes.
export const HAIR = [mix(P.violet, P.white, 0.12), C(P.violet), C(P.violet).multiplyScalar(0.8)];
// Hair cap: two violet steps only (light and mid), so the temples never read as a dark hood or flap.
export const HAIR_CAP = [HAIR[0], mix(P.violet, P.white, 0.06), mix(P.violet, P.white, 0.06)];
// A lighter violet step for about a third of the hair facets (the side-part half and scattered plates).
export const HAIR_LIGHT = [mix(P.violet, P.white, 0.3), mix(P.violet, P.white, 0.18), mix(P.violet, P.white, 0.06)];
// Cap band: a mint ring above the brow, the cap's second tone (ramp light and mid only).
const MINT = ramp(P.mint);
export const CAP_BAND = [MINT.light, MINT.mid, MINT.mid];
// Deep violet body, so the coral sock and sun cuff stand clear of the boot in value.
export const BOOT = set(mix(P.violet, P.navy, 0.48));
// Raised boot sole: a lighter violet, so the kicked-up sole is not a bright cream plank seen from behind.
export const SOLE = set(mix(P.violet, P.white, 0.2));
// Sock cuff: a small sun-yellow turned-down band (the one glowing touch on the figure).
export const CUFF = set(mix(P.sun, P.white, 0.1));
// Grass base: three greens (light top, grass, deep skirt) and sun flowers.
export const GRASS_HI = set(mix(P.grass, P.sun, 0.2));
export const GRASS = set(C(P.grass));
// A low-contrast grass step for irregular turf patches.
export const GRASS_SOFT = set(mix(P.grass, P.sun, 0.12));
export const GRASS_DEEP = set(mix(P.grass, P.blue, 0.3).multiplyScalar(0.72));
export const FLOWER = set(C(P.sun));
// Mesh routing: the shorts' sun step goes to the cream mesh's warm half, the blue-violet shade to its own
// tinted mesh; light and mid skin steps go to the skin mesh's warm half, the amber shade to its cool half.
export const PALE_SUN = new Set([SHORTS[0]]);
export const PALE_SHADE = new Set([shortsShade]);
export const SKIN_SUN = new Set([SKIN[0], SKIN[1], ...HEAD_SKIN, KNUCKLE[0]]);
