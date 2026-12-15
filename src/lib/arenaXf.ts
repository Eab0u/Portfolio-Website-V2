import { anchorOf } from "./focus";
import { islandReady, warmIsland } from "./arenaAssets";
import { enterPlay, isPlaying, playZ, type PlayId } from "./play";

// Where the arena sits in the world during the dive. At z=0 it is tiny and sits exactly on the island in the overview
// (`target`); at z=1 it is full size at the world origin. The overview shrinks toward the same point meanwhile.
export const xf = { x: 0, y: 0, z: 0, s: 1 };
export const target = { x: 0, y: 0, z: 0, s0: 0.2 };

const smooth = (t: number) => t * t * (3 - 2 * t);

// Recompute the transform from playZ and return the eased dive progress (0 to 1).
export function updateXf() {
  const e = smooth(playZ.z);
  xf.s = target.s0 ** (1 - e);
  xf.x = target.x * (1 - e);
  xf.y = target.y * (1 - e);
  xf.z = target.z * (1 - e);
  return e;
}

export const BASE_SCALE = 0.07; // the arena at this scale is exactly the satellite island you see in the overview (ArenaBody uses the same number)
const HUB = { x: 0, y: 0.1, z: 0, s0: 0.23 };

// Dive into an island: aim the arena at the island's spot in the overview, then start the transition.
let diving = false;
export function dive(id: PlayId, reduced: boolean) {
  if (isPlaying() || diving) return; // already diving or leaving: leave the target alone
  diving = true;
  warmIsland(id, true);
  // Wait for the island's models (usually already warm) so the arena never pops in late or blanks the scene.
  void islandReady(id)
    .then(() => {
      if (isPlaying()) return;
      const a = id === "hub" ? null : anchorOf(id);
      if (a) Object.assign(target, { x: a.p.x, y: a.p.y, z: a.p.z, s0: BASE_SCALE * a.k });
      else Object.assign(target, HUB);
      enterPlay(id, reduced);
    })
    .finally(() => {
      diving = false;
    });
}
