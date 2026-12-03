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
export const SHIRT = setLit(mix(P.blue, P.ice, 0.08), mix(P.blue, P.ice, 0.35));
// Shoulder yoke: the same blue eased toward violet, so the top of the torso reads as its own plane.
export const YOKE = setLit(mix(P.blue, P.violet, 0.32), mix(P.blue, P.violet, 0.15).lerp(C(P.ice), 0.3));
// Chest and back shade facets: a deeper violet-leaning blue.
export const SHADE_PANEL = set(mix(P.blue, P.violet, 0.4).multiplyScalar(0.9));
// Collar ring: the shirt blue one step darker (the shirt's own ramp shadow as its mid).
export const COLLAR = set(SHIRT[2]);
// Shorts: off-white eased toward ice at about 92 percent value, so they read as a cool deliberate step, not
// beige. ramp() light and mid; the shade leans violet-ice (ramp() light of an ice-violet mix, eased into the
// mid) so turned-away faces stay tinted, not grey-blue.
const SV = mix(P.white, P.ice, 0.18).lerp(C(P.violet), 0.04).multiplyScalar(0.92), SR = ramp(SV);
const shortsShade = mix(ramp(mix(P.ice, P.violet, 0.55)).light, SV, 0.4);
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
export const BOOT = set(mix(P.violet, P.navy, 0.3));
// Boot toe cap: a lighter violet, so each foot reads as three spots (coral sock, violet boot, sun sole).
export const BOOT_TOE = set(mix(P.violet, P.white, 0.2));
// Sock cuff: a small sun-yellow turned-down band (the one glowing touch on the figure).
export const CUFF = set(mix(P.sun, P.white, 0.1));
// Thin side panel on one flank of the shirt: the shirt blue one step darker.
export const SIDE = [SHIRT[1], SHIRT[2], ramp(SHIRT[2]).shadow];
// Boot sole: a dark navy-violet tread under the violet body, so each boot is violet body, light toe, dark sole.
export const TREAD = set(mix(P.navy, P.violet, 0.4));
// Grass base: three greens (light top, grass, deep skirt) and sun flowers.
export const GRASS_HI = set(mix(P.grass, P.sun, 0.3));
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
