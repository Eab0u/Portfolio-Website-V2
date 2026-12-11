import gsap from "gsap";

// Camera focus shared by the island labels and the camera rig: `m` is 0 at rest and 1 on the focused point.
export const focus = { m: 0, x: 0, y: 0, z: 0 };

// Fly the camera to a world point (instant when reduced motion is on).
export function flyTo(p: { x: number; y: number; z: number }, reduced: boolean) {
  gsap.killTweensOf(focus);
  // Aim a little below the label so the island sits mid screen.
  gsap.to(focus, { x: p.x, y: p.y - 0.6, z: p.z, m: 1, duration: reduced ? 0 : 1.2, ease: "power3.inOut" });
}
