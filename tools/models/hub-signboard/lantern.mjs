// A wrought-iron bracket on the right post (arm, curved brace, scroll curl at the tip, a hook) and a
// small hexagonal lantern hanging from it: flared indigo roof with a sun knob and a handle loop,
// glowing cream-yellow panes behind six corner bars, iron bands and a little sun drop underneath.
import { IRON, IRON_HI, SUN, GLOW } from "./palette.mjs";
import { iron, sunny, glow, V, ball, band, fan, ringAround, extrude, chamfer, rect, POST_X, POST_W, LANTERN } from "./shared.mjs";

const X0 = POST_X + POST_W / 2 - 0.005, ARM_Y = 1.92, BAR = rect(0.036, 0.036), THIN = rect(0.024, 0.024);
const rod = (pts, prof, set = IRON) => { for (let i = 0; i < pts.length - 1; i++) extrude(iron, V(...pts[i], 0), V(...pts[i + 1], 0), prof, set, { caps: pts.length === 2 ? true : i === 0 ? "a" : i === pts.length - 2 ? "b" : false }); };
const UPV = V(0, 1, 0);

function bracket() {
  // Back plate on the post, the arm, a curved brace under it, and a scroll curl at the tip.
  extrude(iron, V(X0, 1.62, 0), V(X0, 1.98, 0), chamfer(0.02, 0.1, 0.008), IRON_HI);
  rod([[X0, ARM_Y], [1.53, ARM_Y]], BAR);
  rod([[X0, 1.64], [1.1, 1.75], [1.2, 1.84], [1.34, ARM_Y - 0.01]], THIN);
  const curl = Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 1.6, r = 0.05 - i * 0.005;
    return [1.53 + Math.cos(a) * r, ARM_Y + 0.05 + Math.sin(a) * r];
  });
  rod(curl, THIN);
  // Hook hanging from the arm.
  rod([[LANTERN.x, ARM_Y], [LANTERN.x, LANTERN.top + 0.01]], THIN);
}

function lantern() {
  const { x, top, bottom } = LANTERN, C = (y) => V(x, y, 0), ring = (y, r, k = 0.5) => ringAround(C(y), UPV, r, 6, k);
  const out = (p) => V(p.x - x, 0, p.z);
  // Handle loop (an arch over the roof) and the sun knob.
  const loop = Array.from({ length: 6 }, (_, i) => { const a = (i / 5) * Math.PI; return [x + Math.cos(a) * 0.045, top - 0.06 + Math.sin(a) * 0.065]; });
  rod(loop, THIN);
  // Roof: flared eave, pyramid to a knob.
  const eave0 = ring(top - 0.115, 0.085), eave1 = ring(top - 0.1, 0.112), roof0 = ring(top - 0.088, 0.104);
  band(iron, eave0, eave1, IRON_HI, (p) => out(p).add(V(0, -0.4, 0)));
  band(iron, eave1, roof0, IRON_HI, out);
  fan(iron, roof0, C(top - 0.02), IRON, (p) => out(p).add(V(0, 0.6, 0)));
  ball(sunny, C(top - 0.025), 0.024, SUN);
  // Upper band, glowing panes, corner bars, lower band.
  const y1 = top - 0.115, y0 = bottom + 0.06;
  band(iron, ring(y1 - 0.03, 0.082), ring(y1, 0.082), IRON_HI, out);
  fan(iron, ring(y1, 0.082), C(y1), IRON, () => V(0, 1, 0));
  band(glow, ring(y0, 0.066), ring(y1 - 0.03, 0.074), GLOW, out);
  ring(y0, 0.071).forEach((p, i) => extrude(iron, p, ring(y1 - 0.03, 0.079)[i], rect(0.017, 0.017), IRON, { caps: false }));
  band(iron, ring(y0 - 0.028, 0.078), ring(y0, 0.078), IRON_HI, out);
  // Base: a short inverted pyramid and a sun drop.
  fan(iron, ring(y0 - 0.028, 0.078), C(bottom + 0.012), IRON, (p) => out(p).add(V(0, -0.6, 0)));
  ball(sunny, C(bottom + 0.008), 0.018, SUN, 1.2);
}

export function buildLantern() {
  bracket();
  lantern();
}
