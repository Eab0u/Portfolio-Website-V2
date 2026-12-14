// Keyboard and touch-stick input for play mode. Read once per frame with readMove().
const down = new Set<string>();
export const stick = { x: 0, y: 0 }; // touch stick, each axis -1..1 (y is down-positive like the screen)
let actionQueued = false;
let actionAt = -1e9; // when the action key was last pressed, for games that read it without consuming it

const MOVE_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight", "Space", "KeyE", "KeyQ"]);

export function onKeyDown(e: KeyboardEvent) {
  if (!MOVE_KEYS.has(e.code) || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target as HTMLElement;
  if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || document.querySelector('[role="dialog"]')) return;
  if (e.code === "Space" && /^(BUTTON|A)$/.test(t.tagName)) return; // let a focused button activate
  e.preventDefault();
  if (!e.repeat && e.code === "Space") {
    actionQueued = true;
    actionAt = performance.now();
  }
  down.add(e.code);
}
export const onKeyUp = (e: KeyboardEvent) => void down.delete(e.code);
export const clearKeys = () => {
  down.clear();
  stick.x = stick.y = 0;
};
export const pressAction = () => {
  actionQueued = true;
  actionAt = performance.now();
};
// True if the action key was pressed within the last `ms` milliseconds (does not consume the press).
export const actionRecently = (ms = 220) => performance.now() - actionAt < ms;

// True once per press of the action key (Space) or the on-screen action button.
export function consumeAction() {
  const a = actionQueued;
  actionQueued = false;
  return a;
}
export const isSprinting = () => down.has("ShiftLeft") || down.has("ShiftRight");
// Camera turn input: Q turns left, E turns right.
export const turnInput = () => (down.has("KeyE") ? 1 : 0) - (down.has("KeyQ") ? 1 : 0);

// Move input in screen space: x right, y down (so "up" is -1), length at most 1.
export function readMove(out: { x: number; y: number }) {
  const k = (c: string) => (down.has(c) ? 1 : 0);
  let x = k("KeyD") + k("ArrowRight") - k("KeyA") - k("ArrowLeft") + stick.x;
  let y = k("KeyS") + k("ArrowDown") - k("KeyW") - k("ArrowUp") + stick.y;
  const len = Math.hypot(x, y);
  if (len > 1) {
    x /= len;
    y /= len;
  }
  out.x = x;
  out.y = y;
  return len > 0.05;
}
