# WRECK ESTATE

[Play WRECK ESTATE](https://tront.xyz/wreck/) · [More games by Trent Sterling](https://tront.xyz/games/)

A desktop browser demolition sandbox. Pry a single brick out of a wall, tear open a shutter, or pull the supports out of a building and watch the roof come down. Turn on structural X-ray to see what is still holding together.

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
| P, R | Diagnostics, rebuild the city |

## Run locally

All runtime assets are bundled in `docs/`, including Three.js and Rapier WASM. Serve the folder over HTTP with `python -m http.server 8080 --directory docs` and open [localhost:8080](http://localhost:8080/). The game uses JavaScript modules and a module worker.

Run the simulation and geometry checks with `npm test` using Node.js 24. To exercise the worker benchmark separately run `node tests/benchmark.mjs`.

## Hosting

The public game is a snapshot of `main`’s `docs/` directory. GitHub Pages serves the root of the `gh-pages` branch. For each release, run `npm test`, then publish the tested `docs/` contents to `gh-pages`, including `.nojekyll`. Editing `main` alone leaves the live build unchanged. The project inherits the portfolio domain at `/wreck/`. Keep runtime URLs relative so the same files work locally and under the project path.

Third-party notices are included for [Three.js](docs/three-LICENSE.txt), [Rapier](docs/rapier-LICENSE.txt) and [Barlow](docs/barlow-license.txt).
