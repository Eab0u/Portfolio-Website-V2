// Pack: a chamfered garnet canvas body, a coral lid and flap with a sun buckle strap, a front pocket,
// a violet bedroll strapped on top with sun straps and cream roll ends, and a small lantern hanging off the
// right side: violet cap, frame and base around a glowing sun core (the figure's one glowing accent).
import { PACK, FLAP, SUN, BEDROLL, FLEECE, FRAME, LAMP } from "./palette.mjs";
import { S, V, extrude, chamfer, tube, loft, circle, fan } from "./shared.mjs";

const { coral, violet, sun, glow } = S.pack;
const X = V(1, 0, 0), Y = V(0, 1, 0);

function body() {
  extrude(coral, V(0, 0.378, -0.104), V(0, 0.378, -0.198), chamfer(0.21, 0.18, 0.03), PACK, { side: X });
  // Lid over the top, and a flap down the back to about two thirds of the height.
  extrude(coral, V(0, 0.474, -0.1), V(0, 0.474, -0.206), chamfer(0.218, 0.018, 0.006), FLAP, { side: X });
  extrude(coral, V(0, 0.42, -0.198), V(0, 0.42, -0.212), chamfer(0.214, 0.11, 0.02), FLAP, { side: X });
  // Front pocket below the flap.
  extrude(coral, V(0, 0.33, -0.196), V(0, 0.33, -0.222), chamfer(0.13, 0.066, 0.014), PACK, { side: X });
  // Sun strap down the flap to a square buckle.
  extrude(sun, V(0, 0.425, -0.211), V(0, 0.425, -0.217), chamfer(0.026, 0.11, 0.004), SUN, { side: X });
  extrude(sun, V(0, 0.372, -0.209), V(0, 0.372, -0.222), chamfer(0.044, 0.034, 0.008), SUN, { side: X });
}

function bedroll() {
  const c = V(0, 0.522, -0.152), oct = circle(1, 8, 0);
  loft(violet, [c.clone().add(V(-0.15, 0, 0)), c.clone().add(V(0.15, 0, 0))], oct, [0.05, 0.05], BEDROLL, { side: Y, caps: false });
  // Cream roll ends with a violet spiral core.
  for (const s of [1, -1]) {
    const e = c.clone().add(V(0.15 * s, 0, 0));
    loft(sun, [e, e.clone().add(V(0.004 * s, 0, 0))], oct, [0.05, 0.044], FLEECE, { side: Y, caps: "b" });
    tube(violet, e.clone().add(V(0.002 * s, 0, 0)), e.clone().add(V(0.008 * s, 0, 0)), 0.02, 0.016, BEDROLL, { n: 6 });
  }
  for (const x of [-0.088, 0.088]) {
    loft(sun, [c.clone().add(V(x - 0.011, 0, 0)), c.clone().add(V(x + 0.011, 0, 0))], oct, [0.055, 0.055], SUN, { side: Y, caps: false });
  }
}

function lantern() {
  // Hook out of the pack's right side, then the lantern hanging under it.
  const top = V(-0.15, 0.37, -0.155);
  tube(violet, V(-0.098, 0.4, -0.155), V(-0.154, 0.4, -0.155), 0.008, 0.008, FRAME, { n: 4, caps: "b" });
  tube(violet, V(-0.15, 0.404, -0.155), top, 0.007, 0.007, FRAME, { n: 4, caps: false });
  const hex = circle(1, 6, 0.5);
  loft(violet, [top, top.clone().add(V(0, -0.02, 0))], hex, [0.012, 0.034], FRAME, { side: X, caps: false });
  const g0 = top.clone().add(V(0, -0.02, 0)), g1 = top.clone().add(V(0, -0.072, 0));
  loft(glow, [g0, g1], hex, [0.027, 0.027], LAMP, { side: X, caps: false });
  extrude(violet, g0.clone().add(V(0, 0.002, 0)), g0.clone().add(V(0, -0.006, 0)), circle(0.036, 6, 0.5), FRAME, { side: X });
  extrude(violet, g1.clone().add(V(0, 0.004, 0)), g1.clone().add(V(0, -0.012, 0)), circle(0.034, 6, 0.5), FRAME, { side: X, scaleB: 0.7 });
  // Three thin frame bars over the glass.
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5, o = V(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.03);
    tube(violet, g0.clone().add(o), g1.clone().add(o), 0.005, 0.005, FRAME, { n: 3, caps: false });
  }
  fan(violet, [g1.clone().add(V(0.02, -0.012, 0)), g1.clone().add(V(-0.01, -0.012, 0.017)), g1.clone().add(V(-0.01, -0.012, -0.017))], g1.clone().add(V(0, -0.03, 0)), FRAME, (p) => V(p.x - g1.x, -0.3, p.z - g1.z));
}

export function buildPack() {
  body();
  bedroll();
  lantern();
}
