import { PALETTE } from "./palette";

// Shared beam tint, cycled by clicking the relic: mint, then ice, then violet, then back.
const TINTS = [PALETTE.mint, PALETTE.ice, PALETTE.violet];
let index = 0;
let changedAt = -Infinity;

export const getTint = () => TINTS[index];
export const tintAge = () => (performance.now() - changedAt) / 1000;
export function cycleTint() {
  index = (index + 1) % TINTS.length;
  changedAt = performance.now();
}
