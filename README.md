# WRECK ESTATE

[Play WRECK ESTATE](https://tront.xyz/wreck/) · [More games by Trent Sterling](https://tront.xyz/games/)

A desktop browser demolition sandbox. Pry a single brick out of a wall, tear open a shutter, or pull the supports out of a building and watch the roof come down. Turn on structural X-ray to see what is still holding together.

## [Faultline · 6.0 playtest](https://tront.xyz/wreck/faultline/)

**6.0.2** bundles all runtime JavaScript into two downloads with automatic retries. Run `npm ci` and `npm run build` after editing game sources. Commit both files under `docs/dist/` and the updated `docs/index.html`. The capture tool still stages unbundled sources. To exercise startup under simulated HTTP 503s, serve docs locally and run `node tests/startup.cjs http://127.0.0.1:8080/` with Playwright and Chromium installed.

**6.0.1** fixes [North Quay after the roof drops](tests/fallen-deck.jpg). Hammer the inclined concrete and hit the opening again to widen it. The deck keeps its joint and carries the perimeter as a compound with individual collision hulls. A cut exceeding 140 colliders on the body is declined. Press **P** to see the latest hammer time in the physics worker.


Use **Materials lab** on the title screen or **G → Concrete**. Test repeated blows on the left panel and look through the opening. Compare the layered plaster on the right. In the collapse bay, inspect a concrete post after four hammer strikes. Enlarge the opening until the remaining cross-section fails. **R** rebuilds the lab when you are there. The two North Quay tutorial stages keep their four-hit release.

The [Rust kernel](kernel/README.md) generates irregular cut contours in the simulation worker with SIMD and a matching JavaScript fallback. **P** shows which backend is active and the hit/cache counts. JavaScript clips the convex cells, measures bearing area, tracks cut volume and updates connectivity. Rapier handles bodies and contacts. Three.js draws the persistent material surfaces, cut interiors and smaller effects. Flying dust and decorative splinters are visual effects. The cross-section calculation is a gameplay approximation for upright posts.

Press **Y** after playing to open replay and photo controls. Use **,** and **.** to step recorded samples, **F** for free camera, drag to look and use WASD and Space/C to move. Adjust the lens and sun, then save an HD or 4K PNG. Export temporarily renders at 16:9 and can stall on slower devices. **Y** restores live play. Replay records structural changes and omits transient particles.

The [loop](docs/loop.mp4), loading image and social image use in-game footage. To capture new source material install Playwright and its Chromium browser, then run `npm run capture`. Add `-- --video` with FFmpeg installed for the video source. This workflow stages a temporary copy and writes to `captures/`. It does not replace the published images.

Use `node tests/kernel.mjs --bench` for the contour microbenchmark. Use the same build and seed for comparisons within 6.0. The new lab replaces a warehouse and the fracture geometry changes physics outcomes, so old damage hashes will differ. Publish this branch under `/wreck/faultline/` alongside the stable snapshot.

## Roof climb · 5.6

Start at North Quay or press **G → Roof climb**. Hammer the two closest teal columns in either order. Let the front edge land, then walk up the concrete to the gallery. Look left and right for the next two supports. Bring that span down to reach the upper deck at 7.29 m. Press **R** to rebuild the city.

The rear beam holds the slab on a physics joint. Breaking the beam releases it. Other long, unbroken city decks can pivot on a surviving interior column. Debris and additional damage change the landing, and a severed or perforated deck can fall apart. X-ray identifies the supports and shows when the slab is still connected.

Walk into low rubble to step over it. For a higher edge, move toward it and press **Space**. The climb checks headroom, the path forward and the landing. It stops if the support breaks.

Run `npm run climb` to exercise 40 two-level climbs, including off-center hits, reversed order, different approach speeds and running into a falling slab. Each run checks physical contact, cut volume, descent and release of the lower beam.

## Performance · 5.5

After a collapse, X-ray reuses the regular view's buffers and selects structural members and live fracture triangles separately. Dents keep their mesh across toggles. The renderer prepares damage shaders during loading, culls more street geometry per view and stages lightweight chip meshes during large bursts. Physics, structural cuts and chip movement start immediately. Some distant dents and cosmetic chips can appear over subsequent frames.

The rigid-body worker avoids a redundant registry scan in the vendored Rapier 0.21.0 wrapper, with the standard path available for soft bodies and unknown versions. Physics settings and fracture limits are unchanged. Worker messages pack big batches of debris trajectories. Replay stores affine transforms, compacts incrementally and updates each object once per seek.

### Reproduce a hitch

Press **P** for diagnostics. Press **Shift+P** after a hitch to download the last 1,800 recorded frames as JSON. Timing history stays local. The GPU timer samples only while diagnostics are visible and the browser supports it. A GPU value is the last available sample. Worker timings can repeat between updates. Compare the frame gap with receive time, worker batch duration, rendered triangles, active bodies and the X-ray toggle flag.

### Run the gauntlet

Use Node 24 and run `npm test` for regression tests or `npm run gauntlet` for a seeded run. Run `node tests/gauntlet.mjs . > first.jsonl` and `node tests/gauntlet.mjs . > second.jsonl` in separate processes. Compare with `node tests/compare.mjs first.jsonl -- second.jsonl`. Version 5.6 changes the city layout and collapse physics, so the older damage signatures will differ. To review the [eight recorded runs](tests/results/5.5), run `node tests/compare.mjs tests/results/5.5/5.4-*.jsonl -- tests/results/5.5/5.5-*.jsonl`.

The harness runs 1,078 simulation ticks, 6,578 scenery props, gallery damage, crane and brick tests, five simultaneous street impacts, 24 X-ray toggles during rotation, a tornado, cooldown, replay and a reset. It checks cut errors, body and collider registries, instance slots and signatures of member damage, failed connections and body transforms. The comparison rejects mismatched checkpoints before reporting timings.

Worker and view stages execute sequentially in Node. The harness includes Rapier, transfer and clone costs, Three.js scene preparation and replay recording. It stubs texture painting and excludes GPU rendering, audio, browser scheduling and actual worker transit. Timings are milliseconds. Arrays show median, p95, p99, maximum and count over 16.67 ms. Triangle and draw counts are sampled camera estimates. CPU counters can be coarsely quantized on Linux. Use the browser trace for actual frame pacing.

## Performance · 5.4

City generation runs in slices. Startup prepares structural joint positions and renders a first X-ray frame behind the loading screen. Moving through the city updates changed lots and reuses fracture buffers. Slow displays apply backpressure to worker snapshots while retaining pending structural edits.

Use **H** for the saved Low power setting. Press **P** for main thread, sampled GPU (when supported), worker and startup times. X swap RAF measures from the toggle through the animation callback after the first switched draw, an approximation of responsiveness. Run `npm run bench` for repeatable simulation workloads. Browser rendering time is outside those measurements.

## North Quay · 5.3

Choose **G → Tile column** to enter the ferry hall at 251 Oak St. Keep the hammer aimed at the red tile column to expose the core, break the support and drop the gallery. Press **G** for the mural, ticket kiosk, glass canopy, waterfront and Foundry 5. The hall replaces one industrial lot in the 150-building map. The far shore, bridge and water are background scenery.

A crater retains its original surface coordinates as it breaks into mobile fragments. Hammering a hole repeatedly widens its existing fracture. Tiled surfaces keep the glaze outside the breach and expose aggregate inside it. Detached groups use simplified collision shapes. Tiny secondary chips and dust use bounded visual pools.

## Quick start

Use a mouse and keyboard. Click inside the game to capture the mouse. Press **H** for controls and graphics settings, or **Esc** to pause.

| Keys | Action |
| --- | --- |
| WASD, Shift, Space | Move, sprint, jump or climb a ledge |
| 1, 2, 3 | Hammer, launcher, grabber |
| Left click | Use selected tool |
| G, V | City map, flight |
| X, T | Structural X-ray, slow motion |
| Q, Y | Sandbox, instant replay |
| E | Enter or exit a vehicle |
| U | Hide the remaining HUD while on foot with a mouse |
| P, R | Diagnostics, rebuild the city |

## Run locally

All runtime assets are bundled in `docs/`, including Three.js and Rapier WASM. Serve the folder over HTTP with `python -m http.server 8080 --directory docs` and open [localhost:8080](http://localhost:8080/). The game uses JavaScript modules and a module worker.

Run the simulation and geometry checks with `npm test` using Node.js 24. To exercise the worker benchmark separately run `node tests/benchmark.mjs`.

## Hosting

The public game is a snapshot of `main`’s `docs/` directory. GitHub Pages serves the root of the `gh-pages` branch. For each release, run `npm test`, then publish the tested `docs/` contents to `gh-pages`, including `.nojekyll`. Editing `main` alone leaves the live build unchanged. The project inherits the portfolio domain at `/wreck/`. Keep runtime URLs relative so the same files work locally and under the project path.

Third-party notices are included for [Three.js](docs/three-LICENSE.txt), [Rapier](docs/rapier-LICENSE.txt) and [Barlow](docs/barlow-license.txt).
