import { useSyncExternalStore } from "react";
import gsap from "gsap";
import type { Vector3 } from "three";
import { TOUR } from "./islands";
import { isPlaying } from "./play";

// Camera focus shared by the island labels and the camera rig: `m` is 0 at rest and 1 on the focused point.
export const focus = { m: 0, x: 0, y: 0, z: 0 };

export const focusedIdNow = () => focusedId;

// Island anchors: the world point at the top center of each island and its size scale in the overview (the dive grows the arena out of it).
const anchors: Record<string, () => { p: Vector3; k: number }> = {};
export function registerAnchor(id: string, get: () => { p: Vector3; k: number }) {
  anchors[id] = get;
  return () => void delete anchors[id];
}
export const anchorOf = (id: string) => anchors[id]?.() ?? null;

// Whether the camera is on an island, for the UI (the back button shows only then).
let focused = false;
let focusedId: string | null = null;
const listeners = new Set<() => void>();
function setFocused(v: boolean, id: string | null = null) {
  focused = v;
  focusedId = id;
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export function useFocused() {
  return useSyncExternalStore(subscribe, () => focused, () => false);
}
// The stop the camera is on ("racing", "football", ...), or null at the overview.
export function useFocusedId() {
  return useSyncExternalStore(subscribe, () => focusedId, () => null);
}

// Islands register a getter for their world point so keys and the map can fly to them.
const points: Record<string, () => Vector3> = {};
export function registerStop(id: string, get: () => Vector3) {
  points[id] = get;
  return () => void delete points[id];
}
let stop = TOUR.indexOf("hub"); // where the camera is on the tour, for arrow-key stepping

// Aim a little below the label so the island sits mid screen.
const AIM_DROP = 0.6;

// Re-read the focused stop's world point (after the satellites rescale on resize) so the camera is not left on a stale one.
export function refocus() {
  const get = focused && !isPlaying() ? points[TOUR[stop]] : undefined; // while walking the overview is parked far away
  if (!get) return;
  const p = get();
  focus.x = p.x;
  focus.y = p.y - AIM_DROP;
  focus.z = p.z;
}

// Fly the camera to a world point (instant when reduced motion is on).
export function flyTo(p: { x: number; y: number; z: number }, reduced: boolean, id: string) {
  gsap.killTweensOf(focus);
  setFocused(true, id);
  stop = TOUR.indexOf(id as (typeof TOUR)[number]);
  gsap.to(focus, { x: p.x, y: p.y - AIM_DROP, z: p.z, m: 1, duration: reduced ? 0 : 1.2, ease: "power3.inOut" });
}

// Return to the hub view.
export function flyHome(reduced: boolean) {
  gsap.killTweensOf(focus);
  setFocused(false);
  stop = TOUR.indexOf("hub");
  gsap.to(focus, { m: 0, duration: reduced ? 0 : 1.2, ease: "power3.inOut" });
}

// Fly to a stop by id ("hub" goes home).
export function go(id: string, reduced: boolean) {
  if (id === "hub") flyHome(reduced);
  else if (points[id]) flyTo(points[id](), reduced, id);
}

// Move one stop along the tour (left to right), stopping at either end.
export function step(dir: 1 | -1, reduced: boolean) {
  go(TOUR[Math.max(0, Math.min(TOUR.length - 1, stop + dir))], reduced);
}
