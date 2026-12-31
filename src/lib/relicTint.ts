import { PALETTE } from "./palette";

// Shared beam tint, cycled by clicking the relic: mint, then ice, then violet, then back.
// The violet step is PALETTE.violet blended 25 percent toward PALETTE.ice (#8f7fff), so it glows about as much as mint and ice.
const VIOLET_GLOW = "#8f7fff";
const TINTS = [PALETTE.mint, PALETTE.ice, VIOLET_GLOW];
let index = 0;
let changedAt = -Infinity;

export const getTint = () => TINTS[index];
export const tintAge = () => (performance.now() - changedAt) / 1000;
export function cycleTint() {
  index = (index + 1) % TINTS.length;
  changedAt = performance.now();
}
