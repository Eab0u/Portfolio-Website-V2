import { ARENA_R } from "./play";

// The hub's little car. While `driving`, the avatar rides it: forward and back accelerate, left and right steer.
export const car = { x: -1.6, z: 3.6, heading: 0.6, speed: 0, driving: false };
const LIMIT = ARENA_R - 0.9;

export function resetCar() {
  car.x = -1.6;
  car.z = 3.6;
  car.heading = 0.6;
  car.speed = 0;
  car.driving = false;
}

// Advance the car one step. `move` is the screen-space input (x right, y down).
export function stepCar(dt: number, move: { x: number; y: number }, boost: boolean) {
  const throttle = -move.y;
  car.speed += throttle * (boost ? 13 : 8) * dt;
  car.speed *= Math.exp(-dt * (Math.abs(throttle) > 0.05 ? 0.6 : 2.4));
  car.speed = Math.max(-3.5, Math.min(boost ? 10 : 7.5, car.speed));
  car.heading -= move.x * 1.9 * dt * Math.max(-1, Math.min(1, car.speed / 3.5));
  car.x += Math.sin(car.heading) * car.speed * dt;
  car.z += Math.cos(car.heading) * car.speed * dt;
  const r = Math.hypot(car.x, car.z);
  if (r > LIMIT) {
    car.x *= LIMIT / r;
    car.z *= LIMIT / r;
    car.speed *= 0.6;
  }
}
