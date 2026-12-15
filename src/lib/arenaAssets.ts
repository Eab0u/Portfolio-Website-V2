import { useGLTF } from "@react-three/drei";
import type { PlayId } from "./play";

const COMMON = ["/models/traveler.glb"];
// Every model an island needs once you are standing on it.
export const ASSETS: Record<PlayId, string[]> = {
  hub: ["/models/arena-island.glb", "/models/hub-crates.glb", "/models/hub-console.glb", "/models/hub-signboard.glb", "/models/hub-mailbox.glb", "/models/hub-lamp.glb", "/models/race-car.glb"],
  football: ["/models/arena-island.glb", "/models/player.glb"],
  racing: ["/models/arena-island-slate.glb", "/models/race-car.glb", "/models/tire-stack.glb"],
  volleyball: ["/models/arena-island-sand.glb", "/models/volleyball-net.glb", "/models/referee-chair.glb", "/models/palm.glb"],
  market: ["/models/arena-island-coral.glb", "/models/hub-crates.glb"],
};

const warmed = new Set<PlayId>();
const saveData = () => typeof navigator !== "undefined" && !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// Start fetching an island's models. Safe to call many times. `force` ignores data saver (used when the visitor is clearly heading there).
export function warmIsland(id: PlayId, force = false) {
  if (warmed.has(id) || (!force && saveData())) return;
  warmed.add(id);
  [...COMMON, ...ASSETS[id]].forEach((f) => useGLTF.preload(f));
}

// After the page settles, warm every island one at a time so no single frame has to parse them all.
export function warmAllLater() {
  if (typeof window === "undefined" || saveData()) return;
  const ids = Object.keys(ASSETS) as PlayId[];
  window.addEventListener(
    "load",
    () => ids.forEach((id, i) => setTimeout(() => warmIsland(id), 4000 + i * 1500)),
    { once: true },
  );
}
