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
export const SHIRT = [SB[0], SB[1], mix(SB[2], SB[1], 0.75)];
// Hem lip and bevel: light and mid only, so the hem underside never shows dark flaps.
export const HEM = [SHIRT[0], SHIRT[1], SHIRT[1]];
// Shoulder yoke: the same blue eased toward violet, so the top of the torso reads as its own plane.
const YR = setLit(mix(P.blue, P.violet, 0.32), mix(P.blue, P.violet, 0.15).lerp(C(P.ice), 0.3));
// Its shadow step is the shirt's own shadow, so no dark violet slivers appear on the shoulders.
export const YOKE = [YR[0], YR[1], SHIRT[1]];
// Chest crease: a shallow step, light against mid only, so no dark wedges appear on the chest.
export const CREASE = [SHIRT[0], SHIRT[0], mix(SHIRT[0], SHIRT[1], 0.5)];
// Sleeves: light and mid only, so the sleeve-to-shoulder join never shows a dark sliver.
export const SLEEVE = [SHIRT[0], SHIRT[1], SHIRT[1]];
// Collar ring: plain palette blue, a touch deeper than the ice-nudged shirt.
export const COLLAR = setLit(P.blue, mix(P.blue, P.ice, 0.25));
// Shorts: warm cream off-white (neutral off-white goes grey under the ice fill). ramp() light and mid; the
// shade is ramp()'s own shadow eased mostly back to the cream, so turned-away faces stay pale (no panels).
const SV = mix(P.white, P.sand, 0.14).multiplyScalar(0.96), SR = ramp(SV);
const shortsShade = mix(ramp(SV).shadow, SV, 0.6);
export const SHORTS = [SR.light, SV, shortsShade];
// Skin: sand in the sun, a sand-to-amber mid, and a deeper amber shade from ramp() (no pink or salmon).
const AMBER = mix(P.sand, P.coral, 0.3).multiplyScalar(0.96);
export const SKIN = [ramp(mix(P.sand, P.coral, 0.1)).light, AMBER, mix(ramp(AMBER).shadow, AMBER, 0.45)];
// Head: the same sand and amber, a touch lighter so the dome reads as one warm form.
export const HEAD_SKIN = [mix(P.sand, P.coral, 0.12), mix(P.sand, P.coral, 0.22), AMBER];
// Socks: one solid coral, pre-shifted toward garnet in every step (plain coral lands brick under the fill).
export const SOCK = [mix(P.coral, P.garnet, 0.12).lerp(C(P.violet), 0.08).lerp(C(P.white), 0.1),
  mix(P.coral, P.garnet, 0.4).lerp(C(P.violet), 0.12), mix(P.garnet, P.coral, 0.12).lerp(C(P.violet), 0.07)];
// Hair: saturated violet in light, deep blue-violet only in the darkest step; boots violet with lighter toes.
export const HAIR = [mix(P.violet, P.white, 0.12), C(P.violet), C(P.violet).multiplyScalar(0.8)];
// Hair cap: mid violet as its darkest step, so the temples never read as a dark hood.
export const HAIR_CAP = [HAIR[0], mix(P.violet, P.white, 0.06), C(P.violet)];
// A lighter violet step for about a third of the hair facets (the side-part half and scattered plates).
export const HAIR_LIGHT = [mix(P.violet, P.white, 0.3), mix(P.violet, P.white, 0.18), mix(P.violet, P.white, 0.06)];
export const BOOT = set(mix(P.violet, P.navy, 0.3));
// Boot toe cap: a lighter violet, so each foot reads as three spots (coral sock, violet boot, sun sole).
export const BOOT_TOE = set(mix(P.violet, P.white, 0.2));
// Sock cuff: a small sun-yellow turned-down band (the one glowing touch on the figure).
export const CUFF = set(mix(P.sun, P.white, 0.1));
// Boot sole: a dark navy-violet tread under the violet body, so each boot is violet body, light toe, dark sole.
export const TREAD = set(mix(P.navy, P.violet, 0.4));
// Boot seam: a thin mint line on each boot flank (the one cool accent).
export const LACE = set(C(P.mint));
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
