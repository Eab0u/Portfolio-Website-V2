// The racing island's oval: center line a x b, drivable band between ratios LO and HI of that ellipse.
export const A = 3.5;
export const B = 2.65;
export const LO = 0.75;
export const HI = 1.25;
export const START = { x: 0, z: B, heading: Math.PI / 2 };

// How far around the oval a point is, in quarters 0 to 3 (0 is the start line, the race runs clockwise seen from above).
export function quarter(x: number, z: number) {
  const phi = (Math.atan2(x / A, z / B) + Math.PI * 2) % (Math.PI * 2);
  return Math.floor(phi / (Math.PI / 2)) % 4;
}
export const ratio = (x: number, z: number) => Math.hypot(x / A, z / B);
