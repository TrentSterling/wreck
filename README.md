# WRECK ESTATE

[Play WRECK ESTATE](https://tront.xyz/wreck/) · [More games by Trent Sterling](https://tront.xyz/games/)

A desktop browser demolition sandbox. Pry a single brick out of a wall, tear open a shutter, or pull the supports out of a building and watch the roof come down. Turn on structural X-ray to see what is still holding together.

## Performance · 5.4

City generation runs in slices. Startup prepares structural joint positions and renders a first X-ray frame behind the loading screen. Moving through the city updates changed lots and reuses fracture buffers. Slow displays apply backpressure to worker snapshots while retaining pending structural edits.

Use **H** for the saved Low power setting. Press **P** for main thread, sampled GPU (when supported), worker and startup times. X swap RAF measures from the toggle through the animation callback after the first switched draw, an approximation of responsiveness. Run `npm run bench` for repeatable simulation workloads. Browser rendering time is outside those measurements.

## North Quay · 5.3

Start in the ferry hall at 251 Oak St. Keep the hammer aimed at the red tile column to expose the core, break the support and drop the gallery. Press **G** for the mural, ticket kiosk, glass canopy, waterfront and Foundry 5. The hall replaces one industrial lot in the 150-building map. The far shore, bridge and water are background scenery.

A crater retains its original surface coordinates as it breaks into mobile fragments. Hammering a hole repeatedly widens its existing fracture. Tiled surfaces keep the glaze outside the breach and expose aggregate inside it. Detached groups use simplified collision shapes. Tiny secondary chips and dust use bounded visual pools.

## Quick start

Use a mouse and keyboard. Click inside the game to capture the mouse. Press **H** for controls and graphics settings, or **Esc** to pause.

| Keys | Action |
| --- | --- |
| WASD, Shift, Space | Move, sprint, jump |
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
