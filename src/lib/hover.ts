import { useSyncExternalStore } from "react";

// How many islands the pointer is over (0 or 1 in practice). The outline pass only runs while this is above 0.
let count = 0;
const listeners = new Set<() => void>();
export function setHover(on: boolean) {
  count = Math.max(0, count + (on ? 1 : -1));
  listeners.forEach((l) => l());
}
export function useAnyHover() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
    () => count > 0,
    () => false,
  );
}
