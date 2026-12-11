import { useSyncExternalStore } from "react";
import gsap from "gsap";

// Camera focus shared by the island labels and the camera rig: `m` is 0 at rest and 1 on the focused point.
export const focus = { m: 0, x: 0, y: 0, z: 0 };

// Whether the camera is on an island, for the UI (the back button shows only then).
let focused = false;
const listeners = new Set<() => void>();
function setFocused(v: boolean) {
  focused = v;
  listeners.forEach((l) => l());
}
export function useFocused() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
    () => focused,
    () => false,
  );
}

// Fly the camera to a world point (instant when reduced motion is on).
export function flyTo(p: { x: number; y: number; z: number }, reduced: boolean) {
  gsap.killTweensOf(focus);
  setFocused(true);
  // Aim a little below the label so the island sits mid screen.
  gsap.to(focus, { x: p.x, y: p.y - 0.6, z: p.z, m: 1, duration: reduced ? 0 : 1.2, ease: "power3.inOut" });
}

// Return to the hub view.
export function flyHome(reduced: boolean) {
  gsap.killTweensOf(focus);
  setFocused(false);
  gsap.to(focus, { m: 0, duration: reduced ? 0 : 1.2, ease: "power3.inOut" });
}
