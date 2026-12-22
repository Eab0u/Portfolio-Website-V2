# Vibe round 1 progress

Plan: 8 waves (play-mode engine, loader and UI gating, hub control room, zoom-out overview, football, racing, volleyball and market, cleanup and 3D pages, backlog reconcile).
Working branch: vibe-wip, merged to main per finished wave after npm run check, code critic, artist critic.

- Wave 1 DONE and merged: play mode (enter via "Step onto island", WASD or stick, Q/E or drag to turn, Esc leaves), dusk sky, faceted arena. Critics approved (code after 9 fixes, artist 7.5). Open follow-up: pause parked overview animations while walking (perf). Next: Wave 2 loader and UI gating.
- Wave 2 DONE: 3D loader (LoaderIsland, RevealGroup), chrome hidden until ready, Hello pill, map pill and mountains removed. Note: map removal leaves labels, arrows, swipe, Step onto island; Wave 4 adds the zoom-out overview and a hidden keyboard island list.

## New direction (Sun Dec 13, 11:18 PM ET, from Rahul)
- No buttons for entering islands. Hover an island: white outline. Click: camera dives into the island, no black veil, it is all one map (arena grows out of the island while the overview shrinks; Esc or wheel-out zooms back).
- Physics allowed (hand-rolled is fine). Quality drops fast on phone and laptop: investigate perf (PerformanceMonitor dpr drops, bloom, chromatic aberration, hidden overworld still animating).
- Loader should use real models (island.glb + crystals.glb) not procedural cones. Use the Opus model builder for nicer models wherever geometry is procedural.
- Opus builders launched (worktrees /home/claude/wt-arena, wt-traveler, wt-props, ports 3101 to 3103; brief in /tmp/vibe-models-brief.md): arena-island (+ sand, slate, coral variants), traveler (named nodes head, torso, armL, armR, legL, legR, pack, scarf), hub props (signboard, mailbox with flag node, lamp, crates with pad node, console with lever node). When approved: copy tools/models/<name>* and public/models/<name>*.glb from the worktree into the main repo and swap them into Arena, Player, HubProps.
- Wave 3 (hub plaza with procedural props) is UNCOMMITTED in the working tree on branch vibe-wip: it gets reworked by the seamless-map refactor and the new models before merging.

## Mon Dec 14 (resume 1) status
- PUSHED to main (8b78236): seamless dive + hover outline, perf tiers (recover, no tier drop while playing), traveler.glb avatar with walk cycle, arena-island GLBs (grass/sand/slate/coral; critic capped at 7.17, never approved), hub signboard/mailbox/lamp GLBs (approved 7.5/7.5/7.67), keyboard IslandNav, fixed light count.
- Builder in progress (agent aa0a7c8ebbeefbc60, wt-props): hub-crates (pass 1 6.50, revising), hub-console (lever node) not started.
- TODO: swap crates/console GLBs into HubProps; loader island should use island.glb+crystals.glb; hub car -> race-car.glb; then Waves 4 to 8.

## Mon Dec 14 (later) status
- main is 3 commits ahead of origin/main and NOT pushed: an automatic safety check blocked a combined check+commit+push (likely because push deploys code that had not passed the code critic). Code critic was then run on crates/loader/racing and its findings fixed. Push only when Rahul asks.
- Local commits: modeled crates + loader uses island.glb and crystals.glb; drivable racing island (race-car.glb, oval, tire fence instanced, lap timer); console with lever (all 5 hub props now models).
- Builders finished: arena (7.17 capped), traveler (7.67), props (signboard 7.5, mailbox 7.5, lamp 7.67, crates 7.33, console 7.33).
- TODO: football island (player.glb, ball, goals, keeper), volleyball (palm, net, referee chair, rally), market game, zoom-out overview, tram re-route, Christmas islet (pine.glb), 3D timeline/credits, hub car -> race-car.glb, backlog reconcile and hold removal.

## Mon Dec 14 (evening) status
- Local main is ~8 commits ahead of origin/main, NOT pushed (a safety check blocked a push earlier; push only when Rahul asks naming main). Code critic reviewed and its fixes applied through commit fbd4008; npm run check passes.
- Done locally: all 5 hub props modeled; loader uses real island+crystals; racing island (race car, oval, lap timer); volleyball rally vs bot (first to 5, Space to hit/serve, one palm, chair and net facing); football shootout (footballer avatar, keeper, Space to shoot); night market serving game (3 stalls, customer orders).
- Remaining: zoom-out overview wave, tram re-route outside hub, Christmas islet with pine.glb, 3D timeline and credits, hub car -> race-car.glb, court/pitch markings polish, backlog reconcile and removal of "(Needs: vibe round 1)" holds (only when resolved).

## Mon Dec 14 (night) status
- Tram oval widened (TRAM_SQUASH 0.8), no longer cuts through the hub.
- Pines removed from hub rim; five pine.glb now form a Christmas islet (ice satellite in IslandRing).
- Still open: wave 4 zoom-out overview, 3D timeline/credits, hub car model, court/pitch markings, BACKLOG reconcile, final code critic. Nothing pushed; ask Rahul before pushing main.

## Tue Dec 15 (early)
- Hub car now uses race-car.glb (committed locally, not pushed).
- Next: wave 4 zoom-out overview, 3D timeline/credits, court/pitch markings, final code critic.

## Tue Dec 15 (midday)
- Zoom-out overview: home view already is the overview, scroll out from an island returns to it, map pill gone. Treated as done.
- Volleyball court lines added (not checked by eye; verify floor height for z-fighting).
- Next: 3D timeline/credits pages, football pitch markings, final code critic.

## Tue Dec 15 (morning)
- Football pitch markings and volleyball lines verified by eye, committed.
- Timeline page: rotating 3D ring of weekly snapshots (src/components/timeline), reduced motion stops the spin.
- Credits page still plain; hub integration of About/Contact still open.
- Next: credits 3D touch, final code critic on everything since fbd4008, then ask Rahul about pushing main.

## Tue Dec 15 (9:40am)
- Code critic round on recent commits: CHANGES. Fixed: timeline ring pivot, error boundary, 7 card cap, reduced motion (no Float, demand frameloop), race-car preload, penalty arc, IslandRing boundary.
- Rahul asked: fix load buffering on island entry, give auxiliary islands content. Done: src/lib/arenaAssets.ts warms each island models on hover, at dive start, and staggered after load. Satellite islands got props (stall, pines, beach, crystals).
- Not re-reviewed by critic after fixes.

## Tue Dec 15 (10am)
- Black screen cause: arena suspended at the Canvas root Suspense and blanked the whole scene. Fixed with Suspense around the arena in PlayWorld plus dive() waiting for model fetches (arenaAssets.islandReady, 3.5s cap).
- Overview bodies for football, volleyball, market now ArenaBody (same GLB as the arena, BASE_SCALE 0.07 shared with the dive). Racing and hub overview still use their own models (racing has baked track).
- Not yet code-critic reviewed. Could not measure transition smoothness in this sandbox (no GPU).

## Tue Dec 15 (11am)
- Rahul: dive still stutters. Measured with renderer.info: racing arena was 165k tris (tire-stack.glb x32). Replaced by instanced tori fence (27k). Overview is ~100k tris, 230 draw calls (next target).
- Added ShaderWarm (compiles each island GLB material while on the map). Arenas still add ~5-7 programs from procedural materials on first entry.

## Tue Dec 15 (1pm)
- Critic round on seamless dive/perf: CHANGES, all applied (decor lowered on overview islands, ShaderWarm callback and not during play, dive finally, fetch cache). Not re-reviewed.
- Open: overview island is ~100k tris/230 calls, hub and racing overview bodies not yet the arena models, unused tire-stack.glb (remove in its own commit), About/Contact into hub, credits 3D touch, BACKLOG reconcile.

## Wed Dec 16 (1am)
- Hub already has objects for About, Projects, Contact, Help, Settings (HubArena), so hub integration is treated as done.
- Remaining: hub and racing overview bodies still own models, map view ~100k tris, BACKLOG hold reconcile (do not strip the tag until Rahul confirms), push to main only on Rahul request (29 local commits).
- Waiting on Rahul device feedback on dive smoothness.

## Tue Dec 22
- Rahul asked to go back to the usual routine. Removed the 19 `(Needs: vibe round 1)` tickets from BACKLOG.md and the hold rule from AUTOPILOT.md. Resume chain ended (no further resume scheduled).
