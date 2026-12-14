import { useSyncExternalStore } from "react";

// Play mode: the visitor steps onto an island and walks around it. `null` means the floating overview.
export type PlayId = "racing" | "football" | "volleyball" | "market";

let current: PlayId | null = null;
const listeners = new Set<() => void>();
function set(v: PlayId | null) {
  current = v;
  listeners.forEach((l) => l());
}
export const enterPlay = (id: PlayId) => set(id);
export const exitPlay = () => set(null);
export const isPlaying = () => current !== null;
export function usePlay() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
    () => current,
    () => null,
  );
}

// Shared, mutable state read every frame by the avatar, camera and game logic (kept out of React on purpose).
export const player = { x: 0, z: 0, heading: 0, speed: 0 };
export const cam = { yaw: 0 };

export const ARENA_R = 6.5; // walkable radius of every island arena, in world units
export const PLAYER_SPEED = 3.4;

// Reset the avatar to the arena's start spot (called when an island is entered).
export function resetPlayer() {
  player.x = 0;
  player.z = 2.2;
  player.heading = Math.PI;
  player.speed = 0;
  cam.yaw = 0;
}

// A black veil hides the cut between the overview and an island (and back).
let veilOn = false;
const veilListeners = new Set<() => void>();
const setVeil = (v: boolean) => {
  veilOn = v;
  veilListeners.forEach((l) => l());
};
export function useVeil() {
  return useSyncExternalStore(
    (l) => {
      veilListeners.add(l);
      return () => void veilListeners.delete(l);
    },
    () => veilOn,
    () => false,
  );
}
// Fade to black, run the change, fade back in. With reduced motion the change is instant.
export function withVeil(change: () => void, reduced: boolean) {
  if (reduced) return change();
  if (veilOn) return; // ignore clicks while a cut is already running
  setVeil(true);
  setTimeout(() => {
    change();
    setTimeout(() => setVeil(false), 120);
  }, 260);
}
