import { actionRecently } from "@/lib/controls";
import { player } from "@/lib/play";

// Football: dribble by running into the ball, shoot with Space, beat the keeper. The goal is at z = -GZ.
export const GZ = 4.6;
export const GW = 1.3; // half goal width
export const GH = 1.2;
export const ball = { x: 0, y: 0.22, z: 1.2, vx: 0, vy: 0, vz: 0 };
export const keeper = { x: 0, dive: 0 };
export const game = { goals: 0, saves: 0, msg: "Run into the ball to dribble, Space to shoot", t: 0 };
const R = 0.22;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function resetFootball() {
  game.goals = game.saves = 0;
  game.msg = "Run into the ball to dribble, Space to shoot";
  resetBall();
}
function resetBall(keepMsg = false) {
  Object.assign(ball, { x: 0, y: R, z: 1.2, vx: 0, vy: 0, vz: 0 });
  if (!keepMsg) game.t = 0;
}

export function stepFootball(dt: number) {
  const hx = Math.sin(player.heading);
  const hz = Math.cos(player.heading);
  const dx = ball.x - player.x;
  const dz = ball.z - player.z;
  const d = Math.hypot(dx, dz);
  if (d < 1.4 && ball.y < 0.8 && actionRecently()) {
    ball.vx = hx * 10;
    ball.vz = hz * 10;
    ball.vy = 2.2;
    game.msg = "";
    game.t = 0;
  } else if (d < 1.0 && ball.y < 0.6) {
    if (d < 0.8 && player.speed > 0.2) {
      const push = player.speed * 1.2 + 0.8;
      ball.vx += (hx * push - ball.vx) * Math.min(1, dt * 10);
      ball.vz += (hz * push - ball.vz) * Math.min(1, dt * 10);
    }
  }
  ball.vy -= 9.5 * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  ball.z += ball.vz * dt;
  if (ball.y <= R) {
    ball.y = R;
    ball.vy = ball.vy < -1.5 ? -ball.vy * 0.4 : 0;
  }
  const fr = Math.exp(-dt * (ball.y <= R + 0.01 ? 1.4 : 0.1));
  ball.vx *= fr;
  ball.vz *= fr;
  // Keeper: slides to cover the ball, dives when a shot comes in.
  const want = clamp(ball.x * 0.9, -GW + 0.25, GW - 0.25);
  keeper.x += (want - keeper.x) * Math.min(1, dt * (ball.vz < -4 ? 7 : 2.2));
  keeper.dive += ((ball.vz < -4 ? clamp(ball.x - keeper.x, -1, 1) : 0) - keeper.dive) * Math.min(1, dt * 8);
  if (ball.z < -GZ + 0.45 && ball.z > -GZ - 0.2 && Math.abs(ball.x - keeper.x) < 0.5 && ball.y < 1.2 && ball.vz < 0) {
    ball.vz = Math.abs(ball.vz) * 0.5;
    ball.vx += (ball.x - keeper.x) * 3;
    game.saves += 1;
    game.msg = "Saved!";
    game.t = 0;
  }
  if (ball.z < -GZ - 0.3) {
    game.t = 0;
    if (Math.abs(ball.x) < GW && ball.y < GH) {
      game.goals += 1;
      game.msg = "GOAL!";
    }
    else game.msg = ball.y >= GH ? "Over the bar" : "Wide";
    resetBall(true);
  }
  game.t += dt;
  if (Math.abs(ball.x) > 3.6 || ball.z > 5.2) resetBall();
  if (game.msg && game.msg !== "Run into the ball to dribble, Space to shoot" && game.t > 2.5) game.msg = "";
}
