// One crate: a planked box with proud frame battens on all twelve edges, plank seams on the four sides,
// a diagonal brace on the front and back, an optional strap with a buckle, and a cream stencil stamp.
import { CREAM } from "./palette.mjs";
import { cream, V, ball } from "./shared.mjs";
import { brick } from "../lib/plate.mjs";

const Y = V(0, 1, 0);

// c: bottom center, s: size, yaw: radians. look = { soup, body, deep, strap: [soup, set] | null, stamp: "star" | "ring" | "diamond" }.
export function crate(c, s, yaw, look) {
  const X = V(Math.cos(yaw), 0, -Math.sin(yaw)), Z = V(Math.sin(yaw), 0, Math.cos(yaw)), h = s / 2, mid = c.clone().addScaledVector(Y, h);
  const at = (x, y, z) => mid.clone().addScaledVector(X, x).addScaledVector(Y, y).addScaledVector(Z, z);
  const { soup, body, deep } = look, t = s * 0.075;
  brick(soup, mid, X.clone().multiplyScalar(h * 0.97), Y.clone().multiplyScalar(h * 0.97), Z.clone().multiplyScalar(h * 0.97), body);
  // Battens: 4 vertical posts and 8 horizontal rails, proud of the panels.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) brick(soup, at(sx * (h - t), 0, sz * (h - t)), X.clone().multiplyScalar(t), Y.clone().multiplyScalar(h), Z.clone().multiplyScalar(t), deep);
  for (const sy of [-1, 1]) for (const sz of [-1, 1]) brick(soup, at(0, sy * (h - t), sz * (h - t)), X.clone().multiplyScalar(h - 2 * t), Y.clone().multiplyScalar(t), Z.clone().multiplyScalar(t), deep);
  for (const sy of [-1, 1]) for (const sx of [-1, 1]) brick(soup, at(sx * (h - t), sy * (h - t), 0), X.clone().multiplyScalar(t), Y.clone().multiplyScalar(t), Z.clone().multiplyScalar(h - 2 * t), deep);
  // Plank seams on the four sides (two per side).
  for (const y of [-h / 3, h / 3]) {
    for (const sz of [-1, 1]) brick(soup, at(0, y, sz * h * 0.975), X.clone().multiplyScalar(h - 2 * t), Y.clone().multiplyScalar(s * 0.008), Z.clone().multiplyScalar(0.004), deep);
    for (const sx of [-1, 1]) brick(soup, at(sx * h * 0.975, y, 0), X.clone().multiplyScalar(0.004), Y.clone().multiplyScalar(s * 0.008), Z.clone().multiplyScalar(h - 2 * t), deep);
  }
  // Diagonal braces on the front and back faces.
  for (const sz of [-1, 1]) {
    const d = X.clone().multiplyScalar(h - 2 * t).add(Y.clone().multiplyScalar(h - 2 * t)), L = d.length();
    brick(soup, at(0, 0, sz * (h - t * 0.4)), d.clone().normalize().multiplyScalar(L), d.clone().normalize().cross(Z).normalize().multiplyScalar(t * 0.8), Z.clone().multiplyScalar(t * 0.5), deep);
  }
  // Strap around the sides with a buckle on the front.
  if (look.strap) {
    const [ss, set] = look.strap, w = s * 0.07;
    for (const sz of [-1, 1]) brick(ss, at(h * 0.45, 0, sz * (h + 0.006)), X.clone().multiplyScalar(w), Y.clone().multiplyScalar(h + 0.006), Z.clone().multiplyScalar(0.008), set);
    brick(ss, at(h * 0.45, h + 0.006, 0), X.clone().multiplyScalar(w), Y.clone().multiplyScalar(0.008), Z.clone().multiplyScalar(h + 0.006), set);
    brick(ss, at(h * 0.45, -h * 0.25, h + 0.02), X.clone().multiplyScalar(w * 1.4), Y.clone().multiplyScalar(w * 1.1), Z.clone().multiplyScalar(0.012), set);
  }
  // Corner caps: chunky bevelled blocks on all eight corners in the cap color.
  if (look.cap) for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
    brick(look.cap[0], at(sx * (h - t * 0.9), sy * (h - t * 0.9), sz * (h - t * 0.9)), X.clone().multiplyScalar(t * 1.15), Y.clone().multiplyScalar(t * 1.15), Z.clone().multiplyScalar(t * 1.15), look.cap[1]);
  }
  // Stamp: a cream stencil shape on the front-left panel (no text).
  const p = at(-h * 0.28, h * 0.1, h + 0.008), r = s * 0.24, n = look.stamp === "star" ? 10 : look.stamp === "ring" ? 12 : 4;
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + Math.PI / 2, k = look.stamp === "star" && i % 2 ? 0.45 : 1; return p.clone().addScaledVector(X, Math.cos(a) * r * k).addScaledVector(Y, Math.sin(a) * r * k); });
  for (let i = 0; i < n; i++) cream.lit(pts[i], pts[(i + 1) % n], p, CREAM, Z);
  if (look.stamp === "ring") ball(soup, p.clone().addScaledVector(Z, 0.004), r * 0.5, look.body, 0.2);
}
