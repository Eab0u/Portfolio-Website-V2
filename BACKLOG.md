# Backlog

Status: `[ ]` todo, `[~]` in progress, `[x]` done, `[!]` blocked (reason after it).
Each ticket is ONE small problem (about 30 to 50 changed lines). Take the top unchecked ticket that fits the current theme. If none fit, take the top unchecked ticket. Reviewers add new tickets at the top.
Direction comes from `VISION.md` and `benchmarks/BRIEF.md`. Read both before planning new tickets.

**Current theme: Racing district, pit lane and a sense of speed (week of 2026-12-28; original shapes and palette only, no team colors, numbers, sponsor marks or real circuits). Cinematography, Football and Sci-fi tickets stay open.**

## Review 2026-12-27 visual (small, do after Priority)
- [x] Label collision: in `IslandLabels.tsx` raise the Racing and Football label anchors about 0.25 units above their island tops so the text no longer draws over the track and pitch at the 1280 px hero view
- [x] Mobile labels: below 480 px stagger Racing and Football labels (Racing up 14 px, Football down 14 px) so they stop overlapping each other at 390 px
- [x] Title on focus: in `TitleReveal.tsx` fade the name block to 0.25 opacity (0.4 s) while an island is focused and restore it on back to hub; no change under reduced motion beyond an instant swap
- [x] Mobile title size: below 480 px cap the hero name at about 28 px with tighter line height so the two lines take under 20 percent of the height
- [x] Timeline layout: on `/timeline` reduce the gap between the 3D carousel and the card strip by about 120 px, and add a 40 px right edge fade mask on the card strip so cards stop clipping hard
- [x] Racing speed cue: new `RacingStreaks.tsx` with 10 instanced thin ice quads drifting around the racing island at hero view, wrapped by modulo, no per-frame allocation, static under reduced motion
- [x] Ribbon dashes: in `TramLoop.tsx` add a dashed ice center line (about 40 instanced thin quads along the ribbon) so the ribbon reads as a road and gives scale; keep the mint edge
- [ ] Relic hover hint: at the hero view make the far relic under the mint beam scale to 1.15 on pointer hover with `useCursor` pointer, so the sci-fi pieces reward a hover; none under reduced motion

## Refill 2026-12-25 (sci-fi relic polish, small)
- [x] Relic cursor: in `BeamRelic.tsx` use drei `useCursor` so the pointer becomes a hand while hovering the relic
- [x] Relic ripple easing: in `BeamRelic.tsx` grow the ring with an ease-out curve (`1 - (1 - p) ** 3`) and hold full opacity for the first third before fading, so it does not look linear
- [x] Violet beam weight: in `relicTint.ts` lighten the violet step toward `#8b5cff` (blend `PALETTE.violet` with `PALETTE.ice` about 25 percent) so all three beam tints carry similar glow
- [ ] Beam footprint: add a faint flat mint disc (additive, 0.1 opacity, radius about 0.35) at the base of the beam under the relic, in a new `BeamFootprint.tsx`, static under reduced motion
- [x] Third far ruin: add a smaller third arch to `FarRuins.tsx` at about `[0.6, 3.2, -7.5]`, scale 0.35, own phase
- [ ] Beam motes tint: make `BeamMotes.tsx` motes follow `getTint()` from `relicTint.ts` so the dust matches the beam color

## Review 2026-12-20 visual (small, do after Priority)
- [x] Timeline caption: set the week 8 `caption` in `public/snapshots/index.json` to one line (about 80 chars) like "Walkable hub with a traveler, floating arena islands, a project viewer and a 3D loader."
- [x] (2026-12-22: no change needed, hiding is by design: `globals.css` clips the five pills to `clip-path: inset(50%)` after load because the window buttons now live in the hub; they show on keyboard focus) Button discoverability: the `◆ about`, `◆ projects`, `◆ contact`, `◆ settings` and `◆ help` buttons exist in the DOM but are not visible in 1280x800 shots at 25 s. Find the cause (opacity, transform or z-index on their wrapper); if they are meant to show, fix it; if they are meant to wait for the pointer, fade them to 60 percent after 6 s idle
- [x] Ribbon color: in `TramLoop.tsx` change the night ribbon from near black to a deep `PALETTE` indigo with a faint violet emissive (0.15) so the route reads as part of the palette; keep the mint edge
- [x] Ruins: on the empty small ring island at upper left add one broken arch from 4 instanced faceted blocks (sand and violet from `PALETTE`, procedural boxes, one block tilted), in a new `RuinArch.tsx` under 60 lines
- [x] Light beam: from the hero crystal island add a thin 6-sided cone (additive mint at 0.12 opacity, `depthWrite` off) reaching down toward the hub, slow opacity pulse between 0.08 and 0.16, static under reduced motion, in a new `CrystalBeam.tsx`
- [x] Floating relic: above the upper-right empty ring island add one slowly spinning faceted octahedron (violet with a mint emissive 0.3, procedural, bobbing 0.1 units), static under reduced motion; no symbols or glyphs
- [x] Hub dust: add a tiny instanced field of 24 sand-colored shards drifting up around the hub island base in `Particles.tsx`, or a new file if it would pass 200 lines; skip under reduced motion
- [x] Mobile labels: below 480 px give `IslandLabels.tsx` a text shadow in night at 0.8 and a 10 px size so "Football" stops blending into its island, and clamp x to 8 px inside the viewport so "Night market" stops clipping

## Review 2026-12-13 visual (small, do after Priority)
- [x] Title scrim: add a 160 px bottom gradient (night at 0.55 to transparent, `pointer-events-none`) behind the title block in `TitleReveal.tsx` so the tagline reads over the bright peach boulders
- [x] Sun pop: clicking the sun in `Sun.tsx` squashes it to 0.92 and springs to 1.08 and back over 0.4 s with a GSAP timeline; static under reduced motion
- [x] Timeline caption: add a one line `caption` for week 7 to `public/snapshots/index.json` (the 2026-12-07 week: tram ribbon, football island, night market glow) so the first card is not empty

## Review 2026-12-06 visual (small, do after Priority)
- [x] Credits: add `["tire-stack.glb", 490]` to `MODELS` in `src/app/credits/page.tsx` (check the real size with `ls -l public/models`) so credits lists every shipped model
- [x] Preloader caption: under the gem in `Preloader.tsx` add one mono line (text only, no counter, no button) that cycles "waking the islands", "lighting the lanterns", "laying the tram rails" every 0.8 s, mint at 70 percent opacity; static first line under reduced motion
- [x] Mobile top bar: below 480 px shrink pill text to 11 px and padding to 6 by 10 px so the six pills fit in two rows (today three) and stop covering the crystal island
- [x] Mobile ring ribbon: at 390 px the tram ribbon shows white dashes and z-fights with the hub underside; lift the offWhite edge ring 0.01 above the night ring and set `polygonOffset` on both materials in `TramLoop.tsx`
- [x] Boulders: the bottom rocks in `Cloud.tsx` read grey (off-white center, blue-grey sides). Shift the three value steps to lit sand-rose, mid violet-rose and dark indigo so they stay inside the palette, no new objects
- [x] Tram ribbon visibility: in `TramLoop.tsx` widen the night ribbon by 0.08 and give the inner offWhite edge a mint emissive of 0.4 so the route reads as a glowing rail against the dusk sky at 1280 px
- [x] Timeline: replace the empty "Week 3 · no snapshot" card in `src/app/timeline` with the same card frame, a small dim ice gem and the line "Week 3 · the camera was off", so the grid does not look broken
- [x] Ring islands vs football: the football island at left is too small to read, so after the move ticket in the football theme, raise its scale about 25 percent and nudge it away from the racing island so the two silhouettes do not touch at 1280 px

## Priority (do these first, in order)
- [x] Add island name labels using drei `Html` (Needs: island ring)
- [x] Focus the camera on an island when its label is clicked (GSAP tween) (Needs: island ring)
- [x] Add a "back to hub" button
- [x] Add keyboard navigation between islands (left and right arrows) (Needs: island ring)
- [x] Add swipe navigation between islands on touch (Needs: island ring)
- [x] Add a small map panel listing islands with click-to-fly (Needs: island ring)
- [x] (model) Finish the racing island with the oval track baked into a flat top (`racing-island.glb`, replaces the tinted hub island in `RacingIsland.tsx`). A flat ring on the hilly hub island failed 4 passes (hovers, hides, edge-on at the hero camera). A near-passing version (round 82, avg 7.33 on pass 8 of 8, every score 7+) is saved in `.autopilot/wip/racing-island/` (`generator/` and `racing-island.glb`): copy `generator/*` into `tools/models/` and the GLB into `public/models/` and continue. Open fixes: bunting reads khaki (use coral, mint, sun-yellow, off-white flags; remove the string crossing the track at angle 0); lit sand shade step still brownish under grandstand and stairs (lean coral-rose or violet); sand-cream poles read khaki (use ice or mint-light, or cut pole count by a third); lower strata cone smooth at angles 1 and 3 (add a crease or tilt step); ice wall mid facets slightly cold next to sand. Keep the track size and apron margin. Attempt 2026-12-01 (Opus builder, 6 critic passes, avg 6.67/7.00/7.17/7.17/7.17/7.17, early stop): best round 6 saved in `.autopilot/wip/racing-island/` (replaces the older save); open: ice wall still one cyan family (add violet-blue dark step on about a third of faces away from the sun), scattered peach facets on the wall read as patchwork (limit to upper-left arc in clusters of 2 or 3), coral-rose sand band is a flat slab (two value steps). Then swap it into the scene and review at the hero camera with `tools/scene-crop.mjs`
- [x] (model) (approved 2026-12-13, artist critic APPROVE avg 7.67 on round 157, builder opus) Generic faceless footballer, ONE figure in its own GLB (`player.glb`): rounded faceted head with no face, a solid `PALETTE.blue` shirt and `PALETTE.offWhite` shorts (no stripes, numbers or crest), `PALETTE.sand` limbs, mid-stride pose, small grass tuft base. Original and generic. Hints from past rejections: shade sides went mauve, use `ramp()` from `tools/models/lib/shade.mjs`, keep the silhouette chunky and readable at 0.1 scale Attempt 2026-11-15 (Opus builder, 8 critic passes, avg 6.33/6.33/6.33/6.50/6.67/6.83/7.00/7.33, REJECT at the cap, every score 7+): best round saved in `.autopilot/wip/player/` (`generator/` and `player.glb`); copy `generator/*` into `tools/models/` and the GLB into `public/models/` and continue. Open fixes: back mitt at angle 1 is a long tan block (shorten to a fist, angle off the hip); near leg at angle 1 is a straight stick (more knee bend, calf taper); angle 0 raised forearm is a stiff vertical box (lean 10 to 15 degrees outward, chamfered thumb wedges); violet nape sliver is a stray patch (merge into hair or delete); head is a smooth egg (nose wedge, stronger cheek blush near #ff8f86); add a violet-leaning shadow step on shorts and thighs and a thin mint accent (boot lace or side seam). Attempt 2026-12-01 (Opus builder, 4 critic passes, avg 7.33 each, early stop): best round 4 saved in `.autopilot/wip/player/` (replaces the older save); open: raised back-foot sole is a large flat yellow-tan plank at angles 1 and 2 (thin dark tread or rotate the foot), shorts shade panel pale lavender lighter than the shirt (use about #8f7fe0 lit, add a fold facet), head still a flat slab at angle 2 (2 or 3 cheek facets), near leg at angle 1 straight Attempt 2026-12-02 (Opus builder, 5 critic passes, avgs 7.00/7.17/7.00/7.17/7.17, every score 7+, early stop): best round 16 saved in `.autopilot/wip/player/` (replaces the older save); open: back shoe still a long flat slab at angles 1 and 2 (shorten about 25%, lighter violet toe cap barely visible), forward fist large at angle 3, torso is a near-uniform blue block (add a hem chamfer or shoulder-to-chest crease), head a smooth blank oval at angle 0 (tilt 5 degrees or bigger hair tuft) Attempt 2026-12-04 (Opus builder, 4 critic passes, avgs 6.67/7.33/7.33/7.33, every score 7+, early stop): best round 6 saved in `.autopilot/wip/player/` (replaces the older save); open: shaded shorts read cool grey-green at angles 1 and 2 (warm the shade step via ramp and emissive), violet hair side mass reads as a flap at angle 1 (stop the cap at ear height, two violet steps), pink sock cuff close in value to the shoe at angles 1 and 2 Attempt 2026-12-05 (Opus builder, 5 critic passes, avgs 6.83/7.17/7.17/7.17/7.17, every score 7+ from pass 2, early stop): best round 73 saved in `.autopilot/wip/player/` (replaces the older save); open: trailing boot sole reads a flat tan slab at angle 2, hands boxy mitts, shirt side panels too close in value to the chest at angle 2, trailing shin foreshortened at angle 2 Attempt 2026-12-10 (Opus builder, 6 critic passes, avgs 7.00/7.17/7.33/7.33/7.33/7.33, every score 7+, early stop): best round 122 saved in `.autopilot/wip/player/` (replaces the older save); open: forearm and fist read as stacked slabs at angle 2 (one tapered prism with a fist at least as wide as the forearm top), hard knee block step (end the thigh in a wider 6-sided knuckle overlapping the calf), yellow toe studs read as a card on a flat lid (small cleat wedges on a sloped boot top) Attempt 2026-12-12 (Opus builder, 5 critic passes on rounds 143, 146, 148, 149, 153, avgs 7.17/7.17/7.33/7.33/7.33, every score 7+, stopped by time): best round 153 saved in `.autopilot/wip/player/` (replaces the older save); fixed: head and cap, shaded skin, knee, boots, shirt planes; open: at angle 2 the trailing thigh, shorts hem and boot still cluster at the hip, light diamond facets on the trailing shorts leg, shirt back at angle 1 is one slab, near fist at angle 3 is large Attempt 2026-12-11 (Opus builder, 4 critic passes on rounds 127, 130, 132, 135, avgs 7.17/7.17/7.00/7.00, every score 7+, early stop): the saved round 122 is kept in `.autopilot/wip/player/` unchanged; the fixes tried (one swept knee then two prisms plus a chamfered cap, tapered forearm, violet boot sole with pyramid studs, warm skin shade, periwinkle shorts shade) landed but the average never passed 7.17; remaining critic notes: knee cap still a heavy block at angle 0, hands plain blocks, shirt a few large planes
- [x] (model) (Hints from the 2026-11-08 attempt: Opus builder, 5 critic passes all REJECT, avg scores 7.33/7.33/7.5/7.33/7.5. Best was round 6 and round 8, no hard rejects. Remaining notes: far-side garnet endplates go mauve in shade, orange band at coral to yellow nose seam, flat navy inlets and arches, muddy violet diffuser; retry with those four fixed, the round copies were lost with the old sandbox, so rebuild from these notes) Generic open-wheel race car (`race-car.glb`): ONE car, bright coral body, contrasting sun wing and nose, four visible wheels, small cockpit and helmet bump. No livery, numbers or marks. Original shapes only
- [x] (model) (Hints from the 2026-11-08 attempt: Opus builder, 5 critic passes all REJECT, avg 6.7/7.3/7.0/7.1/7.0, best round 7. Notes: shaded barrier faces drift rose or violet instead of coral, barrier run reads as one slab, thin white slivers at tire tread edges, cream treads grey-blue in shade, grey-teal top strip; retry with the barrier as a separate simpler model) Tire stack and barrier set (`tire-stack.glb`): ONE stack of 4 tires in blue and offWhite bands, plus a short run of barrier blocks. Generic, no sponsor marks Attempt 2026-12-02 (Opus builder, 6 critic passes, avgs 6.33/7.00/7.17/7.17/7.17/7.17, every score 7+ from pass 2, early stop): best round 12 saved in `.autopilot/wip/tire-stack/` (`generator/` and `tire-stack.glb`; copy `generator/*` into `tools/models/` and the GLB into `public/models/`); open: pale hairlines at every blue/cream seam (fill each junction with a dark navy bead ring about 0.03 tall), dark-blue crescent under the base tire (clip lugs and bead to y >= 0 or sink the tire 0.02), lugs read as scattered tilted cubes (equal size, one height, 16 per row, strict +15 and -15 slant), cream tire bead and recess too close in value (recess about #d9a86a) Attempt 2026-12-04 (Opus builder, 7 critic passes, avgs 7.00/7.17/7.17/7.33/7.33/7.17/7.17, every score 7+, early stop): best round 21 saved in `.autopilot/wip/tire-stack/` (replaces the older save); open: stack reads a little like drums (thin the navy seam rings about 40 percent and raise the tread), cream barrier stripe goes grey-beige on shaded faces, barrier coral is flat (add a darker lower step), top hub detail small (artist critic APPROVE 7.50 on 2026-12-05 pass 1, builder opus)
- [x] Show the island: load `/models/island.glb` with `useGLTF` and render it under the hero crystal in `Scene`. Reframe the camera and group so the island's tip clears the title text and the whole island is visible. Keep it centered, let it bob slowly (skip when reduced motion). The model is done (2,505 triangles, 268 KB); do not edit the generator.
- [x] Preloader timing: keep the overlay up for at least 2.4 s so the gem is actually seen (it now flashes for about half a second once the canvas is ready). Draw the gem in facet by facet over the first 1.2 s, then breathe. Reduced motion: show it static for 0.8 s.
- [x] Preloader exit: right now the gem fades over the finished scene and looks like a small gem floating inside the big crystal. Fade the gem out first (0.35 s), then fade the dark overlay away (0.9 s), and ease the camera in slightly during the fade.
- [x] (model) Add a procedural `Island` component (faceted top, tapered underside, flat shading, palette colors) and render one under the hero crystal (2026-10-26: artist critic rejected twice, scores about 6/5/3/6/4/4. Notes: island tip collides with the title text so reframe camera and group; top reads pale mint, use grass with 3 value steps and close the rim; underside near-black violet, lift to lit violet with a blue-dark shadow side; coral tip detached, make it a continuous inverted pyramid; add secondary props like sand rocks and small crystals. Retry with all of that in one pass; trees come from the tree set ticket, leave a clear spot for them; use Node procedural geometry; if rejected after 5 revisions, split into rock and top tickets; 2026-10-28 retry, 6 critic rounds, still rejected, last scores 7/7/7/6/7/6: Node generator with vertex-color GLB (about 1300 tris) was close; remaining notes: grass outer band muddy teal (want true #3ddc84 as the large ring and a clear 3-ring value step), sand rim reads beige or salmon not three clean #f2c98a steps, underside slabs still flat and dim, stalactites same value as body (make ice or light violet), props and crystals too small and desaturated at preview scale. Rejected in two runs now, stays [!] until the weekly review resets it)
- [x] (model) Crystal cluster: 5 to 7 faceted crystals of different heights, mint and violet, one glowing core (7 main crystals plus detail; artist critic APPROVE on pass 5)
- [x] (model) Palm tree: ONE palm in its own GLB (`palm.glb`), curved faceted trunk, 6 or 7 broad folded fronds in 3 values, 2 or 3 clearly visible coral or sun coconuts below the crown, sand mound base. Hints from earlier rejections: fronds were thin and pale, coconuts hid under the canopy, trunk shadow side went muddy mauve (artist critic APPROVE on pass 3, avg 7.5, built by Opus after the pass-1 and pass-2 fixes)
- [x] (model) Pine tree: ONE pine (artist critic APPROVE on pass 2, avg 7.5, built by Opus): ONE pine in its own GLB (`pine.glb`), 3 or 4 faceted tiers in 2 or 3 palette greens and blues (not one grass hue), tapered tip, a few visible ornaments, round rock base. Hints from earlier rejections: shaded side went teal, tiers looked like regular stacked skirts, small props were too tiny to read
- [x] Redesign the preloader mark in `src/components/Preloader.tsx` (the current three CSS slivers look unfinished). Use one faceted gem drawn as inline SVG: an octahedron-style shape with 6 to 8 triangle facets in mint, violet, and ice from `src/lib/palette.ts`, a soft glow beneath, a slow breathing scale, and a facet-by-facet shimmer that runs around the gem. No text, no counter. On finish, the gem scales up slightly while the overlay fades. Respect `prefers-reduced-motion` (static gem). Keep it centered and sharp on mobile.
- [x] Fix `tools/snapshot.mjs` so the weekly snapshot shows the real site, not the loader: after load, wait until the preloader overlay (`[role="status"]`) is detached (up to 20 s), then wait 2.5 s more, then take the screenshot. If the overlay is still there after 20 s, exit with an error so the Action fails instead of committing a bad image.
- [x] Remove the Start button and the "Enter" / "Enter (no music)" step from `src/components/Preloader.tsx`. The overlay should fade out by itself when loading reaches 100%. No buttons, no sound prompt, sound stays off. Keep the percent counter for now. (The visitor should land straight in the world.)
- [x] Make the `/dev/model-preview` lights neutral so palette colors show true: warm white sun (`#fff4e0`), neutral fill (`#e8ecff`) at lower intensity, ambient up a little. The old orange sun and blue fill shifted mint toward teal and caused model rejections.
- [x] Replace the percent counter in the preloader with a small looping loading animation (a spinning faceted crystal made of CSS or a tiny R3F mesh, palette colors only). Keep the auto fade out.


## Review 2026-12-27 (code review fixes, small, do after Priority)
- [x] Lint: in `PitchConfetti.tsx` line 26 add the missing `reduced` dependency to the `useEffect` (or read it from a ref) so `npm run lint` is clean; confetti must still fire once per kick
- [ ] Perf: run `npx gltf-transform meshopt` on `ruin-arch.glb`, `relic.glb`, `cine-camera.glb` and `steamer.glb` only; check `/dev/model-preview` and the 1280 px hero shot, keep a file only if it looks identical, log before and after sizes
- [ ] Perf: run the same meshopt compression on `race-car.glb`, `palm.glb`, `hub-signboard.glb`, `island.glb` and `hub-mailbox.glb`; check the hub, racing and volleyball play views, revert any file that changes look or fails to load
- [ ] Place `steamer.glb` in `MarketArena.tsx` on a counter or crate the play camera sees from the front (measure bounds first, the header says 1.0 tall but it is 0.54); check 1280 and 390 px shots for no overlap with plates
- [ ] A11y: add a visually hidden button (focus ring visible, label "Change the beam color") in a new `RelicKey.tsx` that calls `cycleTint()` from `relicTint.ts`, rendered next to the help button; no new dependency
- [ ] Docs: when `public/snapshots/index.json` has the week 10 entry, set its one line `caption` (2026-12-21 week: light beam, floating relic you can click, far ruins, goal confetti); skip if the entry is not there yet

## Week of 2026-12-28 theme: Racing district, pit lane and a sense of speed (original shapes and palette only, no team colors, numbers, sponsor marks or real circuits)
- [x] (model) (approved 2026-12-29, artist critic APPROVE avg 7.50, builder opus, 1 pass) Pit garage (`pit-garage.glb`): ONE open-front garage with a sloped roof, two bays, a mint light strip and a sun-yellow canopy edge, in `PALETTE` ice, violet and coral value steps (never grey), under 3k triangles, no signage text or marks
- [x] (model) (approved 2026-12-29, artist critic APPROVE avg 7.67 on round 5 after one reject at 7.33, builder opus) Start light gantry (`light-gantry.glb`): ONE arch over the track with five round lamps in a row (offWhite housings, emissive coral), faceted pylons in violet steps, under 2k triangles, no marks
- [x] Best lap kept: in `Timer.tsx` save the best lap to `localStorage` (wrapped in try/catch) and load it on mount so the best time survives a reload; show it as "best" from the first frame
- [x] Speed lines: new `SpeedLines.tsx` with 24 instanced thin ice quads streaming past the camera while `car.speed` is above 70 percent of top speed, wrapped by modulo, no per-frame allocation; none under reduced motion
- [x] Grass dust: new `GrassDust.tsx` with 12 instanced sand tetrahedra puffing behind the car while `ratio()` is outside `LO` to `HI` and the car moves, fading over 0.5 s; none under reduced motion
- [x] (Needs: pit-garage.glb) Place the pit garage beside the start line, just outside the tire fence near `START` in `track.ts`, scale so it is about the height of the car times 3, in `RacingArena.tsx` inside the existing `Suspense`
- [x] (Needs: light-gantry.glb) Place the gantry over the start line in `RacingArena.tsx`, and flash the five lamps one by one (0.3 s apart) when the car first moves; static lit lamps under reduced motion

## Review 2026-12-20 (code review fixes, small, do after Priority)
- [x] (2026-12-22: 651 KB to about 251 KB each, four files; /dev/model-preview renders matched the old files) Perf: run `npx gltf-transform meshopt` (the `compress:models` command) on the four `public/models/arena-island*.glb` files only (651 KB each), then take a play-mode shot of each island palette and compare with the old build; keep the GLBs only if they look identical, and log before and after sizes
- [x] (2026-12-22: racing-island 954 to 168 KB, traveler 292 to 86 KB, floodlight 416 to 89 KB, stand 319 to 66 KB; previews matched) Perf: run the same meshopt compression on `racing-island.glb`, `traveler.glb`, `floodlight.glb` and `stand.glb`; check `/dev/model-preview` for each and the 1280 px hero shot; revert any file that changes look or fails to load
- [x] Perf: in `Arena.tsx` export `warmArena(id)` that calls `useGLTF.preload(FILE[id])`, and call it from `IslandHit.tsx` on first pointer over, so slate, sand and coral arenas are fetched before the click (no change for reduced motion or data saver: skip when `saveData`)
- [x] A11y: in `PlayLayer.tsx` change the touch button `aria-label` from "Action" to "Go" (or the current spot label) so the accessible name contains the visible text
- [x] (already shipped 2026-12-20; 2026-12-22 added the week 9 caption) Docs: add a one line `caption` for week 8 in `public/snapshots/index.json` (2026-12-14 week: walkable island play mode, 3D loader intro, traveler avatar and a cine camera on the hub) so the newest timeline card is not blank
- [!] (2026-12-22 tried, not viable: the hero camera sees the counters from below, so a steamer on a counter top is hidden behind the counter front even at scale 0.13; needs a visible spot such as the island rim or a raised shelf) Place `steamer.glb` on one night market counter in `MarketIsland.tsx` (`useGLTF`, clone, share the island bob); the generator header says 1.0 tall but the bounds are 0.54, so measure first and scale to about 0.08; check 1280 and 390 px shots for no overlap with the plates

## Week of 2026-12-21 theme: Sci-fi ruins, floating relics and a light beam (original shapes, quiet space-fantasy mood only; no game symbols, glyphs, creatures or maps)
- [x] (model) (approved 2026-12-22, artist critic APPROVE avg 7.50 on pass 4, builder opus; 2,847 triangles; the paved deck sits at y 0.46 above the model origin, so lower it by 0.46 times the scale when placing) Floating ruin arch (`ruin-arch.glb`): ONE broken arch of faceted stone in violet, lavender and sand-rose value steps (never grey), one missing keystone gap, two cracked pillars with a few small floating chunks, thin mint glow seams as plain geometric lines (no letters or symbols), under 3k triangles, shaded sides lean violet via `ramp()`
- [x] (model) Relic (`relic.glb`): approved 2026-12-23, artist critic APPROVE avg 7.67 on round 22 (builder opus, 1 critic pass this run), 1,600 triangles, glowing faceted core with violet three prong cradle, periwinkle ring and sand skirt
- [x] (Needs: ruin-arch.glb) Far ruins: new `FarRuins.tsx` places two arches in the far background (z about -6, scale 0.5, fog tinted, not clickable, not a stop), each drifting up and down 0.1 over 9 s at different phases; static under reduced motion; wrap in `Guarded`
- [x] Light beam: new `RelicBeam.tsx`, two crossing translucent prisms (additive, mint fading to transparent by vertex colors) about 3 tall, opacity easing between 0.25 and 0.4 over 6 s, skipped when `quality` is low and static under reduced motion; place it behind the hub at the far left
- [x] (2026-12-25: shipped without its own point light, the scene already has four; emissive core only) (Needs: relic.glb, Light beam) Place `relic.glb` floating at the base of the beam, spinning 0.2 rad/s and bobbing 0.06, with its core emissive feeding a small mint point light only when `quality` is high (keep the scene at four point lights or fewer)
- [x] Dust motes: 40 instanced ice tetrahedra drifting upward around the beam, wrapped by modulo, no per-frame allocation; static under reduced motion
- [x] (2026-12-25: ring ripple only; beam color cycle and help line split into the next two tickets) (Needs: relic.glb) Relic ripple: clicking the relic fires a ring (one torus scaling 0.2 to 1 and fading over 0.6 s) and cycles the beam color mint, ice, violet; with reduced motion show a single 0.2 s color flash; add the interaction to the controls help
- [x] (Needs: Relic ripple) Beam tint cycle: add `src/lib/relicTint.ts` (a tiny module with `cycleTint()` and `getTint()`, mint then ice then violet from `PALETTE`), call `cycleTint()` from the relic click in `BeamRelic.tsx`, and make `RelicBeam.tsx` read `getTint()` in its `useFrame` to set the material `color`; reduced motion gets one 0.2 s flash instead of a fade
- [x] (Needs: Relic ripple) Controls help: add one line to `HelpButton.tsx` saying the floating relic at the left can be clicked

## Review 2026-12-13 (code review fixes, small, do after Priority)
- [x] Wrap `<RacingIsland />` in `<Guarded>` in `Scene.tsx` so a slow or failed `racing-island.glb` no longer blocks the hub, and fix the mis-indented outer `ModelErrorBoundary` block (formatting only, no other change)
- [x] Pitch ball hit area: in `PitchBall.tsx` add an invisible sphere mesh of radius 0.03 (transparent, opacity 0, `depthWrite` false) that owns the pointer handlers and the cursor, so the ball is easy to click on touch; the visible ball stays the same
- [x] Lights: in `PitchLights.tsx` replace the two floodlight point lights with one `PALETTE.sun` point light above the pitch center (intensity 1.0, distance 2.5), keep both lamp meshes; leaves four point lights in the scene
- [x] Stale focus: in `focus.ts` remember the focused stop id and, on window resize, re-read that stop's point and set `focus` x, y, z to it (no per-frame work, no new Vector3 per frame); also drop the `ref.current!` assertion in `IslandLabels.tsx`
- [x] `PitchCrowd.tsx`: give the color and placement layout effect a dependency list (`[reduced, w, d]`) so it stops running on every render
- [x] A11y: in `PitchScore.tsx` keep the `aria-live="polite"` wrapper always mounted (visually hidden when empty) and render the badge inside it once goals is 1 or more, so the first goal is announced
- [x] Credits: in `src/app/credits/page.tsx` replace the hand-typed `MODELS` sizes with `fs.statSync` over `public/models` at build time (server component, no new dependency), keeping the same KB format

## Week of 2026-12-14 theme: Cinematography, a director's cut camera (original code and art, no film or studio marks)
- [x] (model) (artist critic APPROVE avg 7.50 on pass 2, builder opus, 2026-12-14) Generic cine camera on a tripod (`cine-camera.glb`): faceted `PALETTE.violet` and `night` body box, lens barrel with an `ice` glass disc and a `sun` glint, two round reel discs on top, three splayed legs, under 3k triangles, no brand marks, no text; follows `ART_DIRECTION.md`
- [x] (Needs: cine-camera.glb) Place the cine camera at the front edge of the hub island facing the crystal, sharing the island bob, with a slow 15 degree pan back and forth (still under reduced motion)

## Review 2026-12-06 (code review fixes, small, do after Priority)
- [x] Lint: remove the unused `eslint-disable` directive at `src/components/LanternString.tsx:43` so `npm run check` prints no warnings (one line)
- [x] Refactor only: add `src/lib/tram.ts` exporting `TRAM_R = 5.4`, `TRAM_SQUASH = 0.5` and a `tramPose(angle)` helper returning position and heading; use it in `TramLoop`, `TramCar` and `TramStations` so the oval lives in one place (no visual change)
- [x] Lint hygiene: add `.autopilot/**` to `globalIgnores` in `eslint.config.mjs` so the saved wip generators stop printing unused-variable warnings on every check (one line)
- [x] Perf: in `TramCar`, merge the four window boxes into one geometry with `mergeGeometries` from `three/examples/jsm/utils/BufferGeometryUtils.js` (no new dependency) and render it as one mesh with the glass material; same look, 3 fewer draw calls
- [x] Perf: in `Stall`, stop the awning emissive lerp once it is within 0.002 of the target (early return in `useFrame`), so settled stalls do no per-frame work; hover still fades over 0.2 s
- [x] A11y: update the `aria-label` in `SceneClient.tsx` to also name the night market, the tram loop and the football island (one sentence, keep it under 250 characters)
- [!] (artist critic rejected twice on 2026-12-09: at 2x and 3x the figure is under 6 px at the hero camera and its blue shirt is lost in the pink and blue stripes and the pitch bloom; needs a bigger figure on a plain grass patch or a different placement, not a size tweak) Procedural footballer (replaces the stuck `player.glb` route, tell the owner if it is accepted): a new `Footballer.tsx` of at most 60 lines built from chamfered boxes and one low octahedron head in `PALETTE.blue` shirt, `offWhite` shorts, `sand` limbs, mid-stride pose, no face or marks, placed on the pitch deck, still under reduced motion (Needs: Pitch deck)

## Week of 2026-12-07 theme: Football district, the pitch island (blue and garnet mood only, no crests, stripes on kits, numbers or sponsor marks)
- [x] Move `FootballIsland` to a spot the camera sees from above (the 11-18 attempt failed because the hero camera sits below the upper ring): read `IslandRing`, `RacingIsland` and `MarketIsland` positions first, pick a free front spot, raise scale to about 0.3, keep its own bob phase; check 1280 and 390 px shots for no overlap with other islands or the title band
- [x] (Needs: the move above) Reset the `[!]` Pitch deck ticket to `[ ]` and do it at the new spot: a grass box about 0.4 by 0.26 with 5 lighter mowing stripes in one instanced mesh and thin `PALETTE.offWhite` outline and halfway line boxes, sharing the island bob
- [x] Center circle: a thin `PALETTE.offWhite` ring (one `ringGeometry`, 24 segments) and a small center spot on the pitch deck, flat shaded, no animation (Needs: Pitch deck)
- [x] Corner flags: four tiny `PALETTE.coral` and `PALETTE.garnet` triangle flags on thin posts at the pitch corners, one instanced mesh for the cloths, a slow sway of 4 degrees that stops under reduced motion (Needs: Pitch deck)
- [x] Floodlight glow: two `PALETTE.sun` point lights of intensity 1.5 and distance 2 above opposite pitch corners with small emissive lamp octahedra; skipped when `quality` is low (Needs: Pitch deck)
- [x] Crowd dots: 24 instanced tiny cubes in `PALETTE.blue`, `garnet`, `sun` and `offWhite` along one long side of the pitch as a distant crowd, each with a small random bob height; still under reduced motion (Needs: Pitch deck)
- [x] (model) Grandstand block (`stand.glb`): ONE short faceted stand with three tiers of seats in blue and garnet-mood bands, a violet roof slab, two small sun lamps, no crest, no text, under 3k triangles, placed along one long side of the pitch
- [x] Place `stand.glb` on the football island along the back long side of the pitch in a new `PitchStand.tsx` (useGLTF, scale so it is about 0.2 wide, face the pitch, share the island bob); the model carries its own small pitch strip, so hide or sink that strip under the real pitch (Needs: stand.glb)

## Review 2026-11-29 (visual review, small, do after Priority)
- [x] Far mountains: tint the `MountainRow` cones from near-black grey to `PALETTE.night` blended 30 percent toward `PALETTE.violet` (or the nearest purple in the palette), with a thin `PALETTE.mint` rim light on the top face; colors only, then one desktop shot to confirm they read as indigo, not grey
- [x] Sky band: add a faint `PALETTE.violet` gradient to the top 25 percent of the background so the sky above the stars is not a flat near-black band (CSS or background color only)
- [x] Ring island cursor: use `useCursor` pointer on hovered ring islands so they read as clickable (cursor only, no new motion, skipped nowhere)
- [x] (already done: next/image sets width, height and lazy loading) Timeline thumbnails: add `loading="lazy"` and `width`/`height` to the snapshot images so the grid does not shift, and give each card a visible focus ring
- [x] Credits: add one line to `/credits` listing the Draco decoder and each GLB size in KB, from real file sizes only
- [x] Hero hint: after 6 s of no input show a small mono "move to look around" line under the tagline that fades out on the first pointer move; hidden under reduced motion

## Review 2026-11-29 (code review fixes, small, do after Priority)
- [x] (already done: onPointerDown skips when reduced) Reduced motion: in `HubHover` skip setting the click time for `HubBurst` (or return early in `HubBurst`) when reduced motion is on, so the shards do not fly; take one 390 px shot to confirm the pop still works
- [x] Palette hygiene: replace the hex shadows in `WindowPanel` (`#2f1f8a66`, `#f4f1ea40`) and `#0a0b10` in `ModelPreviewScene` with CSS variable or `PALETTE` based values (colors only, no layout change)
- [x] Fix the Next build notice that fails the first `npm run check`: bump `next` (and `eslint-config-next` if it must match) to the patched version the notice names. This ticket explicitly allows that dependency change; keep the diff to `package.json` and the lockfile
- [x] Docs only: in `AUTOPILOT.md` build run section add "start with `git fetch origin && git checkout -B main origin/main`" (runs keep ending on a detached HEAD) and quote the exact commit trailer `Co-Authored-By: Claude <noreply@anthropic.com>`
- [x] Chore: set `rules.run_time_et` in `.autopilot/state.json` to "about 21:30" to match the real run time
- [x] Tram track, new approach (replaces the old ellipse): a low flat ribbon loop lying on the plane under the ring islands (`PALETTE.night`, offWhite edge), at most 12 instanced sleepers, kept clear of the sun and crystal island; check the hero shot reads it as a loop. Only after the Food theme tickets that fit are done

## Week of 2026-11-30 theme: Food culture, a night market block (generic stalls and dishes, no brands, no signage text)
- [x] Lantern glow: in the existing `LanternString` frame loop, ease the lantern material `emissiveIntensity` (set through a ref, no state, no allocation per frame) between 0.8 and 1.4 on a 3 s sine; fixed at 1.2 under reduced motion
- [x] Market warm light: in `MarketIsland`, add one `PALETTE.coral` point light (intensity 0.6, distance 2) above the counters so the stalls glow on the island; read `quality` from `useSettings` and skip the light when it is low
- [x] Plates: a new `Plates.tsx` renders 6 flat offWhite octagon plates in one instanced mesh (3 per counter, positions taken from the two `Stall` placements in `MarketIsland`); plates only, no food yet
- [x] (Needs: Plates) Dumplings: in `Plates.tsx`, put a sun-colored cone dumpling on 4 of the 6 plates in a second instanced mesh, flat shading, no model
- [x] Market lamp posts: a new `MarketLampPosts.tsx` with two thin `PALETTE.night` posts and a small sun octahedron on each top (two meshes each, shared geometry and materials, no instancing) at the island edge, no new light
- [x] Market parallax: the market island drifts 0.05 units against pointer x with one eased `useFrame` lerp in `MarketIsland` (same approach as `MountainRow`); off under reduced motion
- [x] Market island: add a `MarketIsland` component (island.glb tinted `PALETTE.coral` via `useTintedIsland`, scale about 0.3) at a free ring spot the camera sees from above; read `IslandRing` positions first, own bob phase, still when reduced motion, in its own `Guarded`
- [x] (Needs: Market island) Stall: one procedural `Stall` component, a box counter in `PALETTE.sand`, four thin posts and a striped awning of 5 flat slabs alternating `coral` and `offWhite`; place two on the island, sharing its bob
- [x] (Needs: Stall) Lantern string: a row of 7 instanced small octahedron lanterns (`PALETTE.sun`, emissive, slight sway) strung between the stalls on a thin offWhite line; static under reduced motion
- [x] (Needs: Stall) Steam: 10 instanced offWhite shards rising from each stall counter, fading over 2 s, one `useFrame`, off under reduced motion
- [x] (Needs: Stall) Stall hover: hovering a stall sets pointer cursor and brightens its awning 0.3 over 0.2 s; a click makes a small `Html` pill read "Fresh" with a 3 s fade (plain text, no brands)
- [ ] (model) Noodle bowl (`bowl.glb`): a faceted bowl in `PALETTE.coral` and `offWhite` with a heap of sun colored noodle ridges, a mint garnish and two chopsticks, under 3k triangles, no printing or logos, to sit on a stall counter Attempt 2026-12-04 (Opus builder, 7 critic passes, avgs 6.50/7.00/6.83/7.17/7.17/7.17/7.17, every score 7+, early stop): best round 10 (2,644 tris, 286 KB) saved in `.autopilot/wip/bowl/` (`generator/` and `bowl.glb`; copy `generator/*` into `tools/models/` and the GLB into `public/models/`); open: belly shade facets dusty brick lit (retarget the dark coral step toward garnet-leaning coral via ramp), mint garnish small and vanishes at angles 1 and 3 (scale 1.4x, add leaves on the front-left), broth and noodles still warm-on-warm, add one small tertiary touch Attempt 2026-12-05 (Opus builder, 5 critic passes, avgs 7.00/7.17/7.33/7.33/7.33, every score 7+, early stop): best round 82 (2,932 tris, 320 KB) saved in `.autopilot/wip/bowl/` (replaces the older save); open: bare amber broth dome between strands at angles 2 and 3 (split into 4 to 6 facets with alternating value steps), long front strands still read as parallel fries at angles 2 and 3, chopsticks lose their facets when lit (ice top steps lighter, shade toward blue)
- [x] (model) Dumpling steamer stack (`steamer.glb`): three stacked faceted bamboo trays in `PALETTE.sand` tones with a mint lid, a tiny glowing sun lamp on top, under 3k triangles, generic, no marks
- [x] Help panel: add one line for the market ("hover the stalls for a snack")

## Review 2026-11-22 (visual review, small, do after Priority)
- [x] Crystal hover: when the pointer is over the crystal island, ramp its emissive up 0.3 over 0.2 s and use `useCursor` pointer; ease back on leave; skipped under reduced motion
- [x] Ring island hover: hovered ring islands lift 0.08 and tilt 3 degrees toward the cursor, then settle; reuse the existing bob group
- [x] Far layer: add one distant row of 5 dark `PALETTE.night` faceted mountain cones low in the sky behind the ring with a slow parallax of 0.02 on pointer move, one instanced mesh
- [x] Sky top gradient: add a soft `PALETTE.violet` band at the top of the sky gradient in `globals.css` so the dark top reads as dusk, not a flat fill
- [x] Preloader frame: make the loader overlay cover the full viewport (no black bars above and below the box) and center the gem on it (CSS only)
- [x] Footer spacing: add 8 px between the tagline and the Timeline and Credits links at 1280 and 390 px (one class change)

## Review 2026-11-22 (code review fixes, small, do after Priority)
- [x] Gate `/dev/model-preview`: in `src/app/dev/model-preview/page.tsx` call `notFound()` when `process.env.NODE_ENV === "production"` and `process.env.ENABLE_MODEL_PREVIEW` is unset, so the tool route is not live on Vercel (keep it working in `npm run dev`)
- [x] Palette hygiene: replace `#ffffff` in `Particles` with `PALETTE.offWhite`, the hex shadows in `CursorDot` with `var(--accent)` based values, and `bg-[#0d0d1c]` on the credits card with a `--night` token in `globals.css` (colors only, no layout change)
- [x] Split the 330 character class string in `CursorDot.tsx` line 41 into a `const` array joined with spaces (no behavior change, refactor only)
- [x] Fix `tools/snapshot.mjs` week math (open since 2026-11-15, week 3 is missing and week 4 was taken early): name the week that just ended for a Monday run, so the 11-23 snapshot is week 5

## Week of 2026-11-23 theme: Public transit, a tram line between the islands (generic, no real network, route colors or signage)
- [!] (2026-11-22: 3 artist passes, avg 5.17 / 7.33 / 6.17, critic notes contradicted each other: grey sleepers and tube, smooth tube, halo ellipse crossing sun and crystal island. Best state: ice tube radius 0.06 with 5 radial segments, 0.65x0.1x0.2 offWhite emissive sleepers, loop as tilted ellipse rx 5.4 ry 1.5 at z -3.6. Retry with a lower loop that threads between ring islands and clears the sun) Tram track: one `TramLine` component in `Satellites` drawing a closed loop through the ring as a thin tube or flat ribbon (`PALETTE.night`, `offWhite` edge) with about 20 small instanced sleepers; high above the islands, still when reduced motion
- [x] (Needs: Tram track) Tram car: a procedural generic car (a chamfered box body in `PALETTE.mint`, a `PALETTE.offWhite` roof, 4 window boxes, a coral nose wedge, no numbers or logos) that glides along the track curve with `CatmullRomCurve3`; slow, paused under reduced motion
- [x] (Needs: Tram track) Three stations: a small platform box with a roof slab and a glowing `PALETTE.sun` lamp on three ring islands, each placed on the track; platforms share the island bob (done 2026-12-05 as three stations on the tram loop itself, not on the moving ring islands; the route map pill still needs the stations to light up as the car passes)
- [x] (Needs: Tram car) Tram hover: hovering the car shows `useCursor` pointer and a soft ice rim; clicking it makes it stop for 2 s (done 2026-12-05; the steam puffs are the next ticket)
- [x] (Needs: Tram hover) Tram puffs: clicking the tram car also puffs 6 small offWhite shards upward from it that fade in 0.8 s (one instanced mesh, one `useFrame`, none under reduced motion)
- [x] (Needs: Tram car) Help panel: add one line for the tram ("watch the tram loop the islands, click it to stop it")
- [ ] (model) Generic tram car, ONE car in its own GLB (`tram.glb`): a rounded faceted body in `PALETTE.mint` and `offWhite`, two glowing window bands, a pantograph arm, small bogies, under 4k triangles, no numbers, stripes or logos. Only attempt if the procedural car looks flat after review; counts toward the three model cap

## Review 2026-11-16 (visual review, do after Priority)
- [x] Mobile top bar: at 390 px Hello and projects touch. Add `top-14` to the Hello pill below the `sm` breakpoint and take a 390 px shot to confirm (one class change)
- [x] Hub click feedback: on pointer down over the hub island, scale it to 1.04 and back over 0.3 s and burst 8 ice shards outward that fade in 0.8 s (reuse the shard mesh, no new deps); skipped under reduced motion
- [x] Sun polish: shrink the sun about 25 percent, move it up and left so it clears the hub top on 390 px, and give it a soft `PALETTE.coral` rim light plus slow rotation so it matches the faceted shading
- [x] Clouds edge fix: fade clouds that cross the viewport edge or sit behind the bottom right island (shift that cloud x by about -1.2 so it is not hidden)
- [x] Credits page: list each shipped GLB by name with "original, generated by tools/models" and the library names with their licences (MIT), in a small two column card; no new dependencies
- [x] Timeline: "no snapshot" placeholder card for missing weeks (done 2026-11-21)
- [x] Timeline: add a 1 line caption under each snapshot card (needs caption text in `public/snapshots/index.json`; add a `caption` field per week first, from real commit facts only)
- [x] Sky top: add a faint star layer (about 60 instanced points, offWhite, slow twinkle) above y 0.6 of the view so the dark top feels like space, not an empty fill

## Week of 2026-11-16 theme: Football district, a generic pitch island (original art, blue and garnet mood only, no crests, stripes, numbers or kit designs)
- [x] Add a `FootballIsland` component: island.glb tinted `PALETTE.grass` via `useTintedIsland`, scale 0.2, at a free spot in the ring (read `IslandRing` positions first, do not overlap them or the title band), own bob phase, still when reduced motion; render it in `Satellites` inside its own `Guarded`
- [!] (Needs: FootballIsland) (2026-11-18 attempt blocked: the hero camera sits below the upper ring islands so their tops are not visible, and at the lower left the island overlaps the racing island and the pitch slab hung over the rim at 0.5 wide. Retry only after FootballIsland moves to a spot the camera sees from above, for example a larger scale near the front, and size the pitch to the deck at about 0.4 by 0.26) Pitch deck: on the island add a flat rectangle (box, `PALETTE.grass`) with 5 lighter mowing stripes as one instanced mesh and thin `PALETTE.offWhite` line boxes for the outline and halfway line; all procedural, shares the island bob
- [x] (Needs: pitch deck) Two generic goals at the pitch ends: thin offWhite box posts and crossbar plus a net drawn as a lattice of thin instanced bars (reads as mesh, not a solid plane); no logos
- [x] (Needs: pitch deck) Ball kick: a low-poly ball (icosahedron detail 1, `PALETTE.offWhite`) rests on the center spot; a click sends it on a short arc toward the nearer goal and it rolls back after 1.5 s; `useCursor` pointer on hover; reduced motion shows a 0.3 s hop only
- [x] (Needs: ball kick) Score pill: a small `Html` badge over the pitch (same style as the serve badge) showing "Goals N", up by one on each kick; `aria-live="polite"`, count in React state
- [x] (model) Floodlight tower, ONE tower in its own GLB (`floodlight.glb`): tapered faceted mast with cross braces, a head of 6 lamp panels with soft `PALETTE.ice` and `offWhite` emissive faces, a `PALETTE.garnet` ladder stripe on the mast, concrete-free palette base. Not a copy of any stadium; keep under 6k triangles

## Review 2026-11-15 (code review fixes, small, do after Priority)
- [x] Refactor only (done 2026-11-21 over four commits): move `HeroCrystal`, `Island`, `HubHover` and `CameraRig` out of `src/components/Scene.tsx` (195 of 200 lines) into `src/components/scene/` files, and fix the mis-indented `ModelErrorBoundary` children. No behavior change; keep each diff under the limit by moving two components per commit if needed
- [x] Use the shipped `pine.glb` (240 KB, currently never loaded): place two clones on the hub island rim behind the crystal (scale so they stay under the crystal tip, share the hub bob) and add `useGLTF.preload` for `/models/pine.glb` and `/models/referee-chair.glb`
- [x] (already done: Hello pill has top-14 below sm) Mobile top bar: at 390 px the Projects pill (`right-52`) reaches the Hello pill (`left-4`). Take a 390 px shot, and if they touch, move the Hello pill to `top-14` below the `sm` breakpoint (one class change, nothing else)
- [x] a11y: add `aria-expanded={open}` to the Help, Projects and Settings buttons so the open state is announced (they only have `aria-haspopup="dialog"` now)
- [x] Clouds, step 1 of the merge: replace the per-mesh `<icosahedronGeometry>` and `<cylinderGeometry>` with two module-level shared geometries and cache the three materials per `dim` value in a module `Map` (36 geometries and 18 materials down to 2 and 12); keep the look identical
- [x] (already done: week math and the missing-week card shipped) Timeline: the snapshot job skipped week 3 and labels week 4 on 11-09. Fix the week math in `tools/snapshot.mjs` (the 12 hour shift) so a Monday 03:30 UTC run names the week that just ended, and make `/timeline` show a short "no snapshot" card for any missing week number

## Review 2026-11-09 (visual review, do after Priority)
- [x] Preloader gem: raise its brightness (emissive mint, offWhite rim light) so it is clearly visible on the dark page from the first frame, and add a slow spin
- [x] Place `referee-chair.glb` on the volleyball island beside the net (`useGLTF` clone, scale to the deck, share the island bob)
- [x] Hub island hover: lift about 0.15 units and show a soft ice rim glow when the pointer is over the hub or crystal island; none under reduced motion
- [x] Crystal click: a click on the hero crystal island gives a short squash and a burst of 8 shards using the existing particle colors; reduced motion shows a color flash only
- [x] Timeline and credits: add 6 slow floating `Particles`-style shards (CSS-only triangles) behind the text so the sub-pages move
- [x] Clouds: shift the two bottom-right clouds so none sits behind the volleyball island at 1280 wide, and keep the title band clear
- [x] Small islands: tint the two plain brown islands with `PALETTE.mint` and `PALETTE.coral` via `tintIsland` so the ring has more color variety (done: sand island is now mint; coral was already in the ring. Artist critic optional polish: a coral top on the bottom-right island)
- [x] Sun: add one low-poly sun disc (icosahedron detail 1, `PALETTE.sun`, unlit) near the horizon band behind the ring, slow pulse, still under reduced motion

## Review 2026-11-08 (code review fixes, small, do after Priority)
- [x] Split the single `ModelErrorBoundary` in `Scene`: give `VolleyballIsland` and `CloudLayer` each their own boundary plus `Suspense`, so one failed GLB no longer hides the crystal, hub island and ring
- [x] Fix: `VolleyballIsland` leaks its tinted island clone. Move the dispose effect from `SmallIsland` into `src/hooks/useTintedIsland.ts` (`scene, color, fade` returns the copy) and use it in both components
- [x] Add `useGLTF.preload` at module scope for `/models/crystals.glb`, `/models/palm.glb` and `/models/volleyball-net.glb` (next to the existing island preload)
- [x] Volleyball: replace the manual `document.body.style.cursor` with drei `useCursor`, and under reduced motion let a click do a short 0.3 s hop with no spin instead of ignoring it
- [x] Clouds: merge each `Cloud` into one mesh with vertex colors and one shared material (36 draw calls down to 6, keep the look and the `dim` tint)

## Refill 2026-11-12 (from VISION.md, small and unblocked)
- [x] Cinematography: letterbox bars frame the intro and slide away as the preloader leaves
- [x] Hero title card: the name and tagline fade and rise in once the preloader leaves; static under reduced motion
- [x] Language learning: a small "say hello" pill under the tagline that cycles Hello, Hola, Bonjour, Bon dia on click (aria-live, no sound)
- [x] Crystal click: a short squash and spring on the hero crystal when clicked (scale only, no bursts); no effect under reduced motion
- [x] Reactive lighting: a faint ice point light follows the pointer across the scene; off under reduced motion
- [x] Sky: a rare shooting-star streak (CSS) crossing the upper sky every 16 s; hidden under reduced motion
- [ ] (Needs: a transparent canvas, since the sky is the canvas CSS background and a CSS layer behind it is hidden) Sky: 24 tiny twinkling star dots in the upper sky behind the scene; static under reduced motion
- [x] Help panel: list the new interactions (click the crystal, say hello) once they exist

- [x] Timeline: read `public/snapshots/index.json` and show each weekly snapshot as a card (image, week label) on `/timeline`
- [x] Home footer: add keyboard-reachable "Timeline" and "Credits" links under the credit line

## Week of 2026-11-09 theme: Racing district, a generic circuit island
- [x] Add a `RacingIsland` component: island.glb tinted `PALETTE.ice`, scale 0.2, front left of the hub (about [-3.9, -1.5, 0.4]), own bob phase, still when reduced motion; render it inside the `Satellites` group in `Scene`
- [ ] (2026-12-12 tried, not viable yet: at the hero camera the racing island top is edge-on, so a car at about 3 px is hidden behind the rim; needs a camera or island placement change first) Put `race-car.glb` on the track and loop it around the oval at a steady pace, tilting into the bends; park it still when reduced motion (Needs: race-car model, track)
- [!] Place two tire stacks (clone the GLB) on the outer track edge, sharing the island bob (Needs: tire-stack model, RacingIsland) (2026-12-05: code critic rejected twice; the tire-stack GLB carries a 2 by 2.4 unit grass slab, so it only fits the narrow apron at scale 0.12, which is about 2 px at the hero camera, invisible. Retry with a placement the camera can see, or a smaller prop-only GLB)

## Review 2026-11-02 (visual review, do after Priority)
- [x] Sky glow: add a warm low horizon band to the sky gradient (`PALETTE.coral` to `PALETTE.violet` at about 25 percent opacity near the bottom) so the islands sit in light, not a void
- [x] Mobile framing: when the viewport aspect is under 0.7, pull the camera back or shrink the island ring radius so no island is cropped at 390 px wide
- [x] Island hover: on pointer over an island, lift it about 0.15 units with a lerp and set `cursor: pointer`; no effect when reduced motion (use `onPointerOver` and `onPointerOut` in `IslandRing`)
- [x] Particle colors: give the drifting shards three palette tints (ice, violet, coral) via per-instance color, keeping the same count
- [x] Sub-pages: reuse the home sky gradient as the background of `/timeline` and `/credits` so they feel part of the world
- [x] Title wrap: add `text-wrap: balance` to the hero name and use a non-breaking hyphen so mobile does not split `Manchanda-Izquierdo` mid-name
- [x] Intro beat: after the preloader fades, ease the camera from slightly closer and lower to its rest position over about 1.5 s with GSAP (skip when reduced motion)
- [x] Depth fade: tint the farthest islands toward `PALETTE.navy` (about 20 percent) using the existing tint helper, so the ring has atmospheric depth

## Week of 2026-11-02 theme: Volleyball district, the sand island
- [x] Refactor only: move the island tint code from `IslandRing.tsx` into `src/lib/tintIsland.ts` (`tintIsland(scene, color)` returns the cloned, recolored scene). No behavior change
- [x] Add a `VolleyballIsland` component: island.glb tinted `PALETTE.sand`, scale 0.42, front right of the hub (about [3.2, -1.4, 0.5]), own bobbing phase, still when reduced motion; render it in `Scene` inside the existing `Suspense` (Needs: tintIsland)
- [x] Put `palm.glb` on the volleyball island: `useGLTF` clone, scale so the crown clears the hub crystal, sit it on the deck, share the island bob (Needs: VolleyballIsland)
- [x] (model) Volleyball net (`volleyball-net.glb`): two tall posts with sun-colored caps, a taut net drawn as a lattice of thin bars (reads as mesh, not a solid plane), offWhite top tape and coral side tapes, small sand footings. Original and generic. One subject per file
- [x] (model) Referee high chair (`referee-chair.glb`): ladder, seat, rail, and a striped coral and ice umbrella, sand footing. Generic, no marks
- [x] Add a procedural low-poly volleyball component: icosahedron detail 1 with 3 panel colors (offWhite, sun, blue from `PALETTE`) via vertex colors, gentle idle hover above the island deck (Needs: VolleyballIsland)
- [x] Cloud puff: one cloud made of 3 to 5 clustered flat-shaded icosahedron puffs with a flat base, offWhite, ice and violet value steps (not grey-teal). Split from the rejected cloud-layer ticket
- [x] Cloud placement: instance 6 clouds below the islands, spread evenly, keep the band behind the title clear, dim far clouds toward `PALETTE.navy`, slow drift, still when reduced motion (Needs: cloud puff)

## Review 2026-11-05 (follow-ups from reviewers)
- [x] Use `h-dvh` instead of `h-screen` on `/timeline` and `/credits` (and add `pb-6` to the home footer credit so it clears mobile bars)

## Review 2026-11-01 (code review fixes, small, do after Priority)
- [x] Hero crystal: replace the icosahedron with `/models/crystals.glb` (`useGLTF`, keep the rotation, `Float` and mobile `fit` scale, hide the mesh behind `Suspense`). Do not edit the generator
- [x] Wrap the `Suspense` block in `Scene` with a small error boundary (class component in its own file) that renders nothing on a failed model load, so the crystal and particles survive
- [x] `IslandRing`: dispose the cloned island geometries in an effect cleanup, and add `useGLTF.preload("/models/island.glb")` at module scope
- [x] Use `h-dvh` instead of `h-screen` on the home `main` so mobile browser bars do not crop the scene or the title
- [x] Move hard-coded hex colors in `WindowPanel`, `SettingsButton`, `HelpButton` and the hero crystal into `:root` CSS variables or `PALETTE` (values must match the palette)
- [x] Update the `SceneClient` aria-label to describe the islands, crystal and drifting shards as they exist now
- [x] In `.github/workflows/weekly-snapshot.yml` run `git pull --rebase origin main` before `git push origin main --tags`

## Review 2026-10-26 (visual review, do after Priority)
- [x] Camera parallax: ease the camera toward the pointer (max about 0.6 units, skip when reduced motion), in `Scene`
- [x] Hero crystal: set `metalness` to 0 and `roughness` to 0.6 so the mint matches the palette instead of going muddy
- [x] Mobile framing: scale the hero crystal and camera distance by viewport aspect so it is not cropped at 390 px wide
- [x] Replace the flat `#0a0b10` background with a two-stop vertical sky gradient (palette colors) behind the scene
- [x] Add a low cool rim light so the dark crystal faces read as color, not black
- [x] Add a minimal `src/app/icon.svg` favicon (original faceted gem) to remove the console 404
- [x] Add a stub `/timeline` page (title, one line, back link) so the route stops 404ing
- [x] Add a stub `/credits` page listing the stack and stating that all art is original

## Review 2026-10-27 (from code critic)
- [x] Weekly snapshot workflow: guard `git tag week-NN` so a re-run with no changes does not fail on an existing tag

## Review 2026-10-25 (code review fixes, small, do after Priority)
- [x] Preloader: finish on Canvas `onCreated` instead of the 4 s timeout when no assets load (drop the fake wait)
- [x] Hero crystal: stop `Float` bobbing when `useReducedMotion` is true
- [x] Add `role="img"` and an `aria-label` describing the 3D scene on the canvas wrapper in `SceneClient`
- [x] Add the footer credit "Built by Claude, one commit at a time." to `src/app/page.tsx`
- [x] Guard the weekly snapshot commit in `.github/workflows/weekly-snapshot.yml` with `git diff --cached --quiet ||`

## Next week theme tickets: World base, the floating archipelago
- [x] Add a sky gradient background and distance fog to `Scene`
- [x] Place 4 smaller islands in a loose ring around the hub, each with a different palette top color (Needs: Island model, now done)
- [x] Add gentle bobbing to each island with different phases (skip when reduced motion) (Needs: Island model, now done)
- [x] Add 300 drifting low-poly particles as one instanced tetrahedron mesh

## Model tooling (do these before any `(model)` ticket)
- [x] Add a `/dev/model-preview` route that loads a GLB from `?src=` on a plain night background with a warm sun light and a fill light
- [x] Add an `?angle=0..3` query param to `/dev/model-preview` for 4 preset camera angles
- [x] Add `tools/models/README.md` explaining the model workflow and how to run a generator script
- [x] Try installing `bpy` in the sandbox and log in `.autopilot/log.md` whether headless Blender works; if not, note the Node fallback

## First models (art must exist before small visual tickets can pass)

## Foundation (loader, settings, shared pieces)
- [x] Use `content/profile.ts` (name and tagline) in the hero text instead of the hardcoded strings
- [x] Add `src/lib/palette.ts` with color tokens: dark navy base, one mint accent, and per-theme accents (blue and garnet, racing red, sand, ice, grass)
- [x] Add a `useReducedMotion` hook and use it to slow the hero crystal rotation
- [x] Pause canvas rendering when the tab is hidden
- [x] Add a preloader overlay that shows a percent counter using drei `useProgress`
- [x] Make the preloader end on a "Start" button that fades the overlay out
- [x] Add a sound opt-in step after Start: "Enter" or "Enter (no music)", saved in state only
- [x] Add a `SettingsContext` (quality, sound, reduced motion) with safe localStorage persistence (try/catch)
- [x] Add a user override for reduced motion in `SettingsContext` (null means follow OS; persist only when the visitor changes it) and start `reducedMotion` as true until synced
- [x] Add a reusable `WindowPanel` component with a path-style title bar and a close button
- [x] Add a settings button that opens a settings `WindowPanel` (Needs: WindowPanel)
- [x] Add a controls help `WindowPanel` for mouse, touch, and keyboard (Needs: WindowPanel)
- [x] Fix `WindowPanel` focus restore when switching panels (restore to the opener only if focus is still inside the panel or on body)
- [x] Open only one `WindowPanel` at a time: lift the open window id into shared state so opening help closes settings and the reverse
- [x] Add a skip link and landmark roles
- [x] Add Open Graph metadata and a generated SVG favicon
- [x] Set canvas `dpr` from the quality setting

## 3D models (one per ticket, follow `ART_DIRECTION.md`, original and generic art only)
- [x] (model) Volleyball net with posts, referee stand, and a ball

## World base
- [x] Add a sky gradient background and distance fog (done: sky gradient and fog shipped)
- [!] Add a slow drifting cloud layer below the islands (instanced low-poly clouds) (2026-11-01: split into the cloud puff and cloud placement tickets at the top, do those instead. 2026-10-31: artist critic rejected twice. Notes: single squashed icosahedrons read as boulders, need 3 to 5 clustered puffs per cloud with flat base; use off-white, ice, violet value steps not grey-teal; keep the band behind the title clear; spread evenly; dim far clouds toward the night base. Split into a cloud-puff geometry ticket and a placement ticket)
- [x] Add camera pointer parallax (done: pointer parallax shipped)
- [x] Add 300 drifting low-poly particles (instanced tetrahedrons)
- [x] Add subtle bloom with low intensity
- [x] Add a vignette pass
- [ ] Add a shared `LowPolyMaterial` (flat shaded) with a soft shade ramp so faces turned from the sun get darker, original code, palette colors only
- [ ] Add gentle wind sway to instanced grass tufts using a small vertex shader (original) (Needs: an island with instanced grass tufts)
- [ ] Add a day and night color shift tied to local time

## Navigation between districts
- [ ] Add a low-poly hover vehicle component (procedural)
- [ ] Move the vehicle with WASD and arrow keys on an island (simple kinematic movement)
- [ ] Add boost on Shift with a particle trail
- [ ] Add on-screen touch joystick for the vehicle
- [ ] Add portal rings that fly the vehicle to another island

## Portfolio content windows
- [x] Add an About `WindowPanel` showing the bio, skills, and interests from `content/profile.ts` (Needs: WindowPanel)
- [x] Add an Experience section to the About window from `content/experience.ts`
- [x] Show experience entries on the `/timeline` route as a career strip above the snapshots
- [x] Add a Projects `WindowPanel` listing project cards from `content/projects.ts` (hide link buttons when a link is null) (Needs: WindowPanel)
- [x] Add a project detail view inside the Projects window
- [x] Add a Contact `WindowPanel` with email and social links (Needs: WindowPanel)
- [x] Add a footer line: "Built by Claude, one commit at a time" (done: footer credit shipped)
- [x] Add a `404` page with a broken low-poly crystal

## Timeline and snapshots
- [x] Add a `/timeline` route with a placeholder list (done: stub shipped)
- [x] Add an empty state for weeks with no snapshot yet
- [x] Show commits, lines added, and lines removed on each card
- [ ] Add a 3D gallery layout for snapshot cards (flat planes in a row)
- [ ] Move the camera between snapshot planes on scroll

## Football district (blue and garnet mood, original art only)
- [x] Add confetti burst on goal
- [ ] Add a penalty shootout toy (aim and shoot with the pointer)

## Racing district (generic circuit)
- [ ] Add speed lines when the car passes the camera
- [ ] Add a pit building with a small light gantry

## Volleyball district
- [x] Add a sand court island with a net
- [x] Add a ball serve animation on click
- [ ] Add a spike toy: timed click for a power meter
- [ ] Add a gentle sand ripple shader under the ball landing spot
- [x] Add a rally counter

## Sci-fi ruins district (mood only)

## Voxel quarry district
- [ ] Add a voxel terrain using instanced cubes
- [ ] Add a block placement toy (click to add, shift click to remove)
- [ ] Add a simple day and night cycle for the quarry sun
- [ ] Add a tool belt of 4 plain colored block types

## Arena district (car and ball mood only)
- [ ] Add a walled arena with a generic boxy car
- [ ] Add a large ball with simple bounce physics (no new dependency)
- [ ] Add boost pads and a boost trail
- [ ] Add a goal counter

## Secrets and polish
- [ ] Add 7 hidden easter eggs, one per district, and a "secrets found" counter in settings
- [x] Add a cursor follower dot on desktop only
- [ ] Add hover glow on interactive 3D objects
- [x] Add a text scramble effect on the hero title
- [x] Add a subtle chromatic aberration pass
- [x] Add idle camera sway that stops on interaction
- [x] Add a light and dark accent toggle (mint and coral accent select in settings)
- [x] Header pill glows follow the accent color (follow-up from the accent toggle review, 2026-11-27)
- [x] Preloader gem glow in `globals.css` (`.gem-body`, `.gem-glow`) still hardcodes mint; tint it from `var(--accent)` with `color-mix` (follow-up, optional)

## Performance and quality
- [x] Add adaptive quality: lower `dpr` when FPS drops
- [ ] Dispose of geometries and materials on unmount in scene components
- [ ] Memoize shared geometries and materials
- [x] Add a simple error boundary around the canvas with a text fallback
- [x] Add a `noscript` fallback with links
- [ ] Add a Lighthouse CI config with performance budgets
- [ ] Add alt text and aria labels to all non-decorative elements
- [ ] Add a Vitest setup with one test for the content files

## Using models in the scene
- [x] Add a `compress:models` npm script that runs glTF-Transform over `public/models/*.glb` (dev script only). Approved new devDependency for this ticket: `@gltf-transform/cli`

## Housekeeping
- [x] Add `.nvmrc` and an `engines` field in `package.json`
- [x] Add a README structure overview
- [x] Add a CI status badge to the README
- [x] Add `sitemap.ts` and `robots.ts`
