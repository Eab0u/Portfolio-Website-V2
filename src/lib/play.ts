import { useSyncExternalStore } from "react";
import gsap from "gsap";

// Play mode: the visitor dives into an island and walks around it. It is one continuous map: `playZ.z` runs 0 (the floating
// overview) to 1 (fully on the island) while the island's detailed arena grows out of the model and the overview shrinks away.
export type PlayId = "hub" | "racing" | "football" | "volleyball" | "market";

let current: PlayId | null = null;
const listeners = new Set<() => void>();
function set(v: PlayId | null) {
  current = v;
  listeners.forEach((l) => l());
}
export const isPlaying = () => current !== null;
export const currentPlay = () => current;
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

export const playZ = { z: 0 };
export const phase = { leaving: false };
// True once the dive has finished and the avatar can be steered.
export const playReady = () => current !== null && !phase.leaving && playZ.z > 0.97;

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

// Dive into an island (instant with reduced motion).
export function enterPlay(id: PlayId, reduced: boolean) {
  if (current || phase.leaving) return;
  resetPlayer();
  playZ.z = 0;
  set(id);
  gsap.killTweensOf(playZ);
  gsap.to(playZ, { z: 1, duration: reduced ? 0 : 1.7, ease: "power2.inOut" });
}

// Climb back out to the map.
export function exitPlay(reduced: boolean) {
  if (!current || phase.leaving) return;
  phase.leaving = true;
  gsap.killTweensOf(playZ);
  gsap.to(playZ, {
    z: 0,
    duration: reduced ? 0 : 1.4,
    ease: "power2.inOut",
    onComplete: () => {
      phase.leaving = false;
      set(null);
    },
  });
}
