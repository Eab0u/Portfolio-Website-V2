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
// Torso body: one flat mid blue, so the shirt is solid (two steps in all: this and the side panel).
export const TORSO = [SHIRT[1], SHIRT[1], SHIRT[1]];
// Grass toy ball: sun and violet patches.
export const BALL_SUN = set(C(P.sun));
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
// Leg openings: a lilac-to-coral step (pale lilac, coral cream, soft coral), so the hem reads as its own plane.
// Waistband: a thin brighter cream line just under the shirt hem.
export const WAIST = [SR.light, SR.light, SV];
// Leg-opening shadow ring: a violet-blue step inside the shorts hem.
export const OPEN_SHADE = set(mix(P.violet, P.blue, 0.4));
export const OPENING = [mix(P.white, P.violet, 0.2).lerp(C(P.ice), 0.08).multiplyScalar(0.86), mix(P.white, P.coral, 0.26).multiplyScalar(0.94), mix(P.white, P.coral, 0.4).multiplyScalar(0.94)];
// Skin: sand in the sun, a sand-to-amber mid, and a deeper amber shade from ramp() (no pink or salmon).
const AMBER = mix(P.sand, P.coral, 0.3).multiplyScalar(0.96);
// Shade step: ramp() of a coral-rose sand, eased halfway back, so shadows go rose, never orange-brown.
const ROSE = mix(P.sand, P.coral, 0.4).lerp(C(P.violet), 0.1);
export const SKIN = [ramp(mix(P.sand, P.coral, 0.1)).light, AMBER, mix(ramp(ROSE).shadow, ROSE, 0.5)];
// Head: the same sand and amber, a touch lighter so the dome reads as one warm form.
export const HEAD_SKIN = [mix(P.sand, P.coral, 0.12), mix(P.sand, P.coral, 0.22), AMBER];
// Socks: one solid coral, pre-shifted toward garnet in every step (plain coral lands brick under the fill).
export const SOCK = [mix(P.coral, P.garnet, 0.06).lerp(C(P.white), 0.12),
  mix(P.coral, P.garnet, 0.26).lerp(C(P.violet), 0.06), mix(P.coral, P.garnet, 0.5).lerp(C(P.violet), 0.06)];
// Knee block: the same sand as the leg, so it reads as a bevel, not a stuck-on cap.
export const KNEE = SKIN;
// Hair: saturated violet in light, deep blue-violet only in the darkest step; boots violet with lighter toes.
export const HAIR = [mix(P.violet, P.white, 0.12), C(P.violet), C(P.violet).multiplyScalar(0.8)];
// Hair cap: two violet steps only (light and mid), so the temples never read as a dark hood or flap.
export const HAIR_CAP = [HAIR[0], mix(P.violet, P.white, 0.06), mix(P.violet, P.white, 0.06)];
// A lighter violet step for about a third of the hair facets (the side-part half and scattered plates).
export const HAIR_LIGHT = [mix(P.violet, P.white, 0.3), mix(P.violet, P.white, 0.18), mix(P.violet, P.white, 0.06)];
// Deep violet body, so the coral sock and sun cuff stand clear of the boot in value.
export const BOOT = set(mix(P.violet, P.navy, 0.48));
// Sole ring and toe cap: a lighter violet, so the boot reads as upper, sole and cap.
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
export const SKIN_SUN = new Set([SKIN[0], SKIN[1], ...HEAD_SKIN]);
