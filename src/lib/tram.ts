// The tram oval lives here: x radius, z squash, and the pose of a point on it.
export const TRAM_R = 5.4;
export const TRAM_SQUASH = 0.5;

// Position on the oval at `angle` (radius `r`, default the rail) and the heading that points along travel.
export function tramPose(angle: number, r: number = TRAM_R) {
  return {
    x: Math.cos(angle) * r,
    z: Math.sin(angle) * r * TRAM_SQUASH,
    heading: Math.atan2(-Math.cos(angle) * TRAM_SQUASH, -Math.sin(angle)),
  };
}
