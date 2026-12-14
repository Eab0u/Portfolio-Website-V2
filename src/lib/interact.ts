import { useSyncExternalStore } from "react";
import { consumeAction } from "./controls";
import { car } from "./drive";
import { player } from "./play";

// Things you can use while walking: stand close and press Space (or the Go button), or just step on an `auto` pad.
export interface Spot {
  id: string;
  x: number;
  z: number;
  r: number;
  label: string;
  onUse: () => void;
  auto?: boolean;
}
const spots = new Map<string, Spot>();
// What the HUD shows: the spot in range and its current label (a label can change while you stay in range, like the car's).
export interface NearView {
  spot: Spot | null;
  label: string;
}
let near: Spot | null = null;
let view: NearView = { spot: null, label: "" };
const listeners = new Set<() => void>();
const setNear = (s: Spot | null) => {
  near = s;
  if (view.spot === s && view.label === (s?.label ?? "")) return;
  view = { spot: s, label: s?.label ?? "" };
  listeners.forEach((l) => l());
};
export function registerSpot(s: Spot) {
  spots.set(s.id, s);
  return () => {
    spots.delete(s.id);
    if (near === s) setNear(null);
  };
}
export function useNearSpot() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
    () => view,
    () => ({ spot: null, label: "" }),
  );
}

// Runs every frame while walking: picks the closest spot in range and fires it on Space (or on stepping onto an auto pad).
export function updateSpots() {
  if (document.querySelector('[role="dialog"]')) {
    consumeAction(); // a window is open: nothing in the world should fire behind it
    return;
  }
  let best: Spot | null = null;
  let bestD = Infinity;
  for (const s of spots.values()) {
    if (car.driving && s.id !== "car") continue; // behind the wheel, only the car is usable
    const d = Math.hypot(player.x - s.x, player.z - s.z);
    if (d < s.r && d < bestD) {
      best = s;
      bestD = d;
    }
  }
  const entered = best && best !== near;
  setNear(best);
  best = near;
  const act = consumeAction();
  if (best && (act || (entered && best.auto))) best.onUse();
}
export const clearSpots = () => {
  spots.clear();
  setNear(null);
};
