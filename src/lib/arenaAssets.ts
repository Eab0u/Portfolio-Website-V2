import type { PlayId } from "./play";

const COMMON = ["/models/traveler.glb"];
// Every model an island needs once you are standing on it.
export const ASSETS: Record<PlayId, string[]> = {
  hub: ["/models/arena-island.glb", "/models/hub-crates.glb", "/models/hub-console.glb", "/models/hub-signboard.glb", "/models/hub-mailbox.glb", "/models/hub-lamp.glb", "/models/race-car.glb"],
  football: ["/models/arena-island.glb", "/models/player.glb"],
  racing: ["/models/arena-island-slate.glb", "/models/race-car.glb"],
  volleyball: ["/models/arena-island-sand.glb", "/models/volleyball-net.glb", "/models/referee-chair.glb", "/models/palm.glb"],
  market: ["/models/arena-island-coral.glb", "/models/hub-crates.glb"],
};

const warmed = new Set<PlayId>();
const saveData = () => typeof navigator !== "undefined" && !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// Start fetching an island's models. Safe to call many times. `force` ignores data saver (used when the visitor is clearly heading there).
export function warmIsland(id: PlayId, force = false) {
  if (warmed.has(id) || (!force && saveData())) return;
  warmed.add(id);
  // drei is imported lazily so the sidebar and keyboard code that calls dive() does not pull three into the first bundle
  void import("@react-three/drei").then(({ useGLTF }) => [...COMMON, ...ASSETS[id]].forEach((f) => useGLTF.preload(f)));
}

// After the page settles, warm every island one at a time so no single frame has to parse them all.
let scheduled = false;
export function warmAllLater() {
  if (typeof window === "undefined" || saveData() || scheduled) return;
  scheduled = true;
  const ids = Object.keys(ASSETS) as PlayId[];
  const go = () => ids.forEach((id, i) => setTimeout(() => warmIsland(id), 4000 + i * 1500));
  if (document.readyState === "complete") go(); // this chunk can load after the window load event has already fired
  else window.addEventListener("load", go, { once: true });
}

// Resolve once every file of an island has been fetched (or after `ms`, so a slow network never blocks the dive for long).
const fetched = new Set<string>();
export function islandReady(id: PlayId, ms = 3500): Promise<void> {
  const files = [...COMMON, ...ASSETS[id]].filter((f) => !fetched.has(f));
  if (files.length === 0) return Promise.resolve();
  const all = Promise.all(files.map((f) => fetch(f).then((r) => r.arrayBuffer()).then(() => void fetched.add(f)).catch(() => undefined)));
  return Promise.race([all.then(() => undefined), new Promise<void>((r) => setTimeout(r, ms))]);
}
