# Impact contour kernel

From the repository root with Node 22 and Rust 1.88.0:

```sh
rustup target add --toolchain 1.88.0 wasm32-unknown-unknown
RUSTUP_TOOLCHAIN=1.88.0 sh kernel/build.sh
node tests/kernel.mjs --bench
```

Commit the generated `docs/kernel-wasm.js` alongside the Rust source. The small WASM binary is embedded so that the simulation worker can start synchronously without a separate binary fetch or MIME configuration. It has no imports. Each worker has its own scratch buffer. If SIMD is unavailable or the browser blocks WASM compilation the JS path computes the same contour. The test deliberately requires SIMD and compares both paths.

`bore(seed, radius, count)` takes a 32-bit seed, positive radius in metres and 3–256 angular samples. The result is a **read-only by convention** Float32Array of radial distances, starting at angle zero. Repeat calls can return the same cached array. Keep the seed and sample count constant when enlarging a hole.

The kernel solves the outer zero of a two-dimensional signed field formed from a core disk and 14 overlapping disks. Every lobe center is inside the core, so each ray stays inside the cutter until the outer intersection. Two rays run per SIMD lane pair. The caller owns geometry subtraction, persistent damage, physics and material response. This kernel has no city-sized field or voxel grid.

The optional microbenchmark reports median time per new contour across seven warmed batches of 10,000 different seeds, including JS dispatch, cache management and result allocation. It does not measure rendering or simulation frame times.
