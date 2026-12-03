// Racing island color sets: [light, mid, shadow] from ramp() on palette tokens, so shadows stay
// hue-shifted and saturated. RACING is the `racing` token from src/lib/palette.ts (a mood hue, no livery).
import { P, C, mix } from "../lib/palette.mjs";
import { ramp } from "../lib/shade.mjs";
export { P, C, mix };

export const RACING = "#ff2e3d";
// Value-only steps (same hue and saturation): the underside sits in shade at every angle, so any hue
// push in its steps shows up as a different island when the model turns.
const val = (c, dl) => C(c).offsetHSL(0, 0, dl);
const set = (c) => { const r = ramp(c); return [r.light, r.mid, r.shadow]; };

// Top: a saturated ice apron with mint facet steps (pale albedo greys out under the scene lights),
// an ice berm, a deep blue track, a mint-grass infield in mowing stripes.
// Sun-facing ice faces wash out, so these sets use the mix itself as the lit step (no lift) and a
// bluer mid, both ramp outputs.
const low = (c) => [ramp(c).mid, ramp(mix(c, P.blue, 0.25)).mid, ramp(c).shadow];
export const APRON = set(mix(P.ice, P.blue, 0.32));
// Apron mint sits one step below the mint posts and ledge (the ramp shadow of mint) so the ring separates.
export const APRON2 = set(ramp(P.mint).shadow);
// Berm and icicles: mint-ice with a violet-ice shade step instead of a hot cyan one.
const ICEM = mix(P.ice, P.mint, 0.2);
export const ICE = [ramp(ICEM).mid.lerp(C(P.white), 0.2), ramp(mix(ICEM, P.blue, 0.25)).mid, ramp(mix(ICEM, P.violet, 0.4)).mid];
// Violet-leaning asphalt, one step lighter than the blue berm so the ring separates from the wall at hero scale.
// Night-indigo tarmac (navy mixed with a violet-leaning electric blue) so kerbs, dashes and checker pop.
const ASPHALT = mix(P.navy, mix(P.blue, P.violet, 0.3), 0.5);
export const TRACK = set(ASPHALT);
export const TRACK2 = set(mix(ASPHALT, P.navy, 0.12));
export const INFIELD = set(mix(P.grass, P.mint, 0.3));
export const INFIELD2 = set(mix(P.grass, P.mint, 0.65));
// Kerbs, barriers, buildings: racing red and off-white, with garnet and electric blue accents.
export const RED = set(RACING);
// Off-white lit faces with ice and ice-blue shade steps (ramp mids), so shaded walls land blue, not khaki.
export const WHITE = [C(P.white), ramp(mix(P.ice, P.white, 0.3)).mid, ramp(mix(P.ice, P.blue, 0.3)).mid];
// Structures: warm sand-cream (chroma that survives shading) with a blue-violet shade step, and mint masts.
// Lit step is the unlifted token (a lift would drain the chroma that keeps them off grey).
const SHADE = ramp(mix(P.ice, P.violet, 0.5)).mid;
// Pit block and tower body: coral-rose sand (#f7a98a family) so lit faces stay peach, not tan.
export const ROSE = "#f7a98a";
// Violet-blue shade step for the rose structures (pit, tower, stair sides); the warm glow lifts it to lilac-blue.
const TIERSH = ramp(mix(P.blue, P.violet, 0.3)).mid;
export const CREAM = [ramp(mix(ROSE, P.white, 0.3)).mid, ramp(ROSE).mid, TIERSH];
// Grandstand walls: the same sand-cream; the shade step leans peach because the ice fill light strips red
// (plain sand goes olive there), and it never matches the ice wall.
// The back wall faces away from the sun into the ice fill, so its shade step is a light peach-cream.
// Mid and shade steps lean coral-rose then violet-rose, so no step under the roof or on the stairs goes brown.
export const STAND = [ramp(mix(P.sand, P.white, 0.25)).mid, ramp(mix(mix(ROSE, P.coral, 0.3), P.violet, 0.08)).mid, C(mix(mix(P.coral, P.violet, 0.3), P.white, 0.2)).offsetHSL(0, 0.1, 0)];
// Masts and posts: one bright mint ramp (they sit in a mint-glow mesh so they stay mint when lit).
export const POLE = set(P.mint);
// Bunting and pennants: coral, mint, sun yellow and off-white, in that order.
export const FLAGS = [C(P.coral), C(P.mint), C(P.sun), C(P.white)];
export const CORAL = set(P.coral);
// Small accents: electric violet and sun yellow, value-only steps so none of them goes near-black navy.
export const VIOLETP = [val(P.violet, 0.08), C(P.violet), val(P.violet, -0.08)];
export const SUNS = [val(P.sun, 0.06), C(P.sun), mix(P.sun, P.coral, 0.3)];
export const BLUE = set(P.blue);
// Garnet keeps its own hue in shade (the ramp shadow leans magenta and goes near-black under the fill).
export const GARNET = [ramp(P.garnet).light, C(P.garnet), val(P.garnet, -0.04)];
// Underside, matching the hub island family: ice cliff band, sand stone lip, violet strata, coral tip.
// Ice wall: ONE mid-ice value with a warm light step and a violet shade step (as on the hub island).
const ICEMID = mix(P.ice, P.blue, 0.36);
// The rim bevel (SNOW, SNOW2) and the cliff share it, so the whole wall is one material from every angle.
// Steps are pre-shifted toward cyan and mint: the fill light adds blue on the faces that carry them.
// Light step is true ice with a faint sun tint (upper-left faces), mid is true ice, and the shade step
// leans violet-ice (#8b9bff family) so shaded facets never read teal or grey-blue.
// Steps about 15% apart: pale ice light, mid ice, and a violet-blue shade step (never teal).
// The mid is pre-shifted toward electric blue so it lights to a saturated ~#8fc4ee, not grey-cyan.
export const CLIFF = [ramp("#d0f2fa").mid, ramp(mix(P.ice, P.blue, 0.22)).mid, ramp("#6f86e0").mid];
// Rim bevel, jagged skirt and upper cliff rows: the same three ice steps (no warm facets on the wall).
export const SNOW = [CLIFF[0], CLIFF[1], CLIFF[2]];
export const SNOW2 = [CLIFF[0], CLIFF[1], CLIFF[2]];
export const CLIFFU = [CLIFF[0], CLIFF[1], CLIFF[2]];
export const BERM2 = CLIFF;
// One sand band with a violet-leaning shade (never orange or olive).
// Mixing sand toward violet drains chroma (grey under shade light), so the mix gets its saturation back.
// The ice fill light strips red, so every step keeps a peach lean (a pale or dull sand goes olive or brown there).
const SANDSH = mix(P.sand, P.coral, 0.3);
export const STONE = [ramp(mix(ROSE, P.white, 0.25)).mid, ramp(mix(ROSE, P.white, 0.12)).mid, ramp(ROSE).mid];
// Lower sand row one value step deeper (coral-rose), split from the upper row by a thin garnet-rose line.
const SD = ramp(mix(ROSE, P.coral, 0.55));
export const STONED = [SD.light, SD.mid, SD.mid.clone().lerp(SD.shadow, 0.5)];
export const GROSE = set(mix(P.garnet, ROSE, 0.3));
// One violet-blue accent band on the lower ice wall (strata mesh keeps it violet under the fill light).
const WV = ramp(mix(mix(P.blue, P.violet, 0.55), P.ice, 0.25));
export const ICEV = [WV.light, WV.mid, WV.shadow];
// Stair tiers (plain body mesh, no warm glow, so the sides stay violet-blue): upward treads take the HI
// highlight, alternating sand and coral-rose.
const VB = ramp(mix(mix(P.blue, P.violet, 0.4), P.white, 0.5));
export const TIER = [VB.light, VB.mid, VB.shadow];
export const TIER2 = [VB.light, VB.mid, VB.shadow];
// One muted mid-violet close to the hub's strata; VHI is the same hue one value step up.
const VMID = mix(P.violet, P.navy, 0.06);
export const VHI = [val(VMID, 0.16), val(VMID, 0.07), val(VMID, -0.08)];
export const VIOLET = [val(VMID, 0.09), VMID, val(VMID, -0.14)];
// Creased ribbons of the cone alternate electric violet and a darker violet. Neither is in HI, so crease
// faces stay violet and only the real ledges catch ice light.
export const VIOLETL = set("#a58cff");
export const VIOLETD = set("#6a3fd0");
// Spikes and tip stay one coral; the shade step stays near the token so lit shade lands coral, not brown-red.
// Two-tone: coral on the lit and mid sides, garnet-violet on the shade side (a sand tip is added in underside.mjs).
export const SPIKE = [ramp(P.coral).light, ramp(P.coral).mid, ramp(P.coral).shadow];
// Peach tip facets alternate with the coral ones on the bottom point, so its big faces read apart.
const PK = ramp(mix(P.coral, P.sun, 0.35));
export const PEACH = [PK.light, PK.mid, ramp(P.coral).mid]; // shade step is the coral token, never brown
export const TIP = SPIKE;
// Glow: sun lamps and ice crystals (mint root to white point, like the hub's crystals).
export const SUN = C(P.sun);
export const CRYSTAL = [mix(P.ice, P.mint, 0.4), C(P.ice), mix(P.ice, P.white, 0.5)];
export const GLASS = set(mix(P.ice, P.mint, 0.25));
// Upward ledges catch ice light, as on the hub island.
export const HI = new Map([[VHI, ramp(P.ice).light], [VIOLET, ramp(P.ice).mid], [STONE, ramp(mix(ROSE, P.white, 0.25)).mid],
  [TIER, STAND[0]], [TIER2, ramp(mix(ROSE, P.white, 0.2)).mid]]);
