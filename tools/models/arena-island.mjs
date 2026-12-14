// Arena island: the big walkable floating island the visitor steps onto in play mode. A flat faceted
// top (walkable disc r 6.5 at y = 0, bumps under 0.03, calm center r 4.5 for game props), a chunky lip
// ring out to r 7.2 with crystal studs and rim groves, then the hub island's strata (sand drips, coral
// earth, ice-teal band) over a tapering violet body with coral spikes, vines and glowing crystals.
// Units: 1 = about a meter, the avatar is about 1 tall. Centered on x/z, top at y = 0, tip near y = -7.6.
// Variants are palette swaps of the same geometry (table in arena-island/palette.mjs):
//   grass -> arena-island.glb, sand -> arena-island-sand.glb, slate -> arena-island-slate.glb, coral -> arena-island-coral.glb
// Run from repo root: node tools/models/arena-island.mjs [grass|sand|slate|coral|all] (default all).
import { VARIANTS } from "./arena-island/palette.mjs";
import { buildArena } from "./arena-island/build.mjs";

const arg = process.argv[2] ?? "all";
for (const name of arg === "all" ? Object.keys(VARIANTS) : [arg]) await buildArena(name);
