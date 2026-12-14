import { actionRecently } from "@/lib/controls";
import { player } from "@/lib/play";
import { BALL_R, G, HX, HZ, NET_H, WIN } from "./court";

export type Side = "you" | "bot";
export const ball = { x: 0, y: 1.3, z: 2, vx: 0, vy: 0, vz: 0 };
export const bot = { x: 0, z: -3 };
export const game = { you: 0, bot: 0, state: "serve" as "serve" | "rally" | "point" | "over", server: "you" as Side, last: "you" as Side, t: 0, msg: "Space to serve" };

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// Send the ball from where it is to (tx, tz), landing after T seconds (T grows with distance so it always clears the net).
function launch(tx: number, tz: number, from: Side) {
  const d = Math.hypot(tx - ball.x, tz - ball.z);
  const T = clamp(0.9 + 0.12 * d, 1.15, 1.7);
  ball.vx = (tx - ball.x) / T;
  ball.vz = (tz - ball.z) / T;
  ball.vy = (BALL_R - ball.y + 0.5 * G * T * T) / T;
  game.last = from;
  game.state = "rally";
  game.msg = "";
}

export function resetGame() {
  game.you = game.bot = 0;
  game.server = "you";
  startServe();
}
function startServe() {
  game.state = "serve";
  game.t = 0;
  game.msg = game.server === "you" ? "Space to serve" : "Bot serves";
  bot.x = 0;
  bot.z = -3;
  ball.vx = ball.vy = ball.vz = 0;
}
function score(winner: Side) {
  game[winner] += 1;
  game.server = winner;
  game.t = 0;
  const over = game[winner] >= WIN;
  game.state = over ? "over" : "point";
  game.msg = over ? (winner === "you" ? "You win!" : "Bot wins") : winner === "you" ? "Point!" : "Bot scores";
}
const other = (s: Side): Side => (s === "you" ? "bot" : "you");

// One step of the match: serve, rally, scoring. Reads the player's position and the Space key.
export function stepGame(dt: number) {
  game.t += dt;
  player.z = clamp(player.z, 0.6, HZ + 1.2);
  player.x = clamp(player.x, -HX - 1.2, HX + 1.2);
  if (game.state === "serve") {
    const you = game.server === "you";
    ball.x = you ? player.x : bot.x;
    ball.z = you ? player.z - 0.45 : bot.z + 0.45;
    ball.y = 1.3 + Math.sin(game.t * 4) * 0.06;
    if (you && actionRecently()) launch(rnd(-1.8, 1.8), -rnd(1.5, 3.4), "you");
    else if (!you && game.t > 1.3) launch(rnd(-1.8, 1.8), rnd(1.5, 3.4), "bot");
    return;
  }
  if (game.state === "over" && game.t > 4) return resetGame();
  if (game.state === "point" && game.t > 1.6) return startServe();
  // Ball flight (it keeps bouncing a little after a point for show).
  const pz = ball.z;
  ball.vy -= G * dt;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  ball.z += ball.vz * dt;
  if (ball.y <= BALL_R && ball.vy < 0) {
    ball.y = BALL_R;
    if (game.state === "rally") {
      const inside = Math.abs(ball.x) <= HX + 0.2 && Math.abs(ball.z) <= HZ + 0.2;
      const landedOn: Side = ball.z > 0 ? "you" : "bot";
      score(inside ? other(landedOn) : other(game.last));
    }
    ball.vy *= -0.5;
    ball.vx *= 0.7;
    ball.vz *= 0.7;
  }
  if (game.state !== "rally") return;
  if (pz * ball.z < 0 && ball.y < NET_H && Math.abs(pz) > 0.35) {
    ball.z = Math.sign(pz) * 0.05;
    ball.vz *= -0.25;
    score(other(game.last)); // into the net
    return;
  }
  if (ball.z > 0 && game.last !== "you" && actionRecently() && Math.hypot(ball.x - player.x, ball.z - player.z) < 1.5 && ball.y < 2.4) {
    launch(clamp(-bot.x * 0.8 + rnd(-1.5, 1.5), -HX + 0.2, HX - 0.2), -rnd(1.4, 3.4), "you");
  }
  // The bot runs to where the ball will come down and swings at it, missing now and then.
  let gx = 0;
  let gz = -2.8;
  if (ball.z < 0.5) {
    const t = (ball.vy + Math.sqrt(Math.max(0, ball.vy * ball.vy + 2 * G * (ball.y - 0.9)))) / G;
    gx = clamp(ball.x + ball.vx * t, -HX, HX);
    gz = clamp(ball.z + ball.vz * t, -HZ, -0.7);
  }
  const dx = gx - bot.x;
  const dz = gz - bot.z;
  const dd = Math.hypot(dx, dz) || 1;
  const sp = Math.min(dd / dt, 2.5);
  bot.x += (dx / dd) * sp * dt;
  bot.z += (dz / dd) * sp * dt;
  if (ball.z < 0 && game.last !== "bot" && Math.hypot(ball.x - bot.x, ball.z - bot.z) < 1.2 && ball.y < 2.3 && ball.vy < 1) {
    if (Math.random() < 0.9) launch(clamp(-player.x * 0.7 + rnd(-1.4, 1.4), -HX + 0.2, HX - 0.2), rnd(1.4, 3.4), "bot");
    else game.last = "bot"; // swung and missed: it will land and the point is decided
  }
}
