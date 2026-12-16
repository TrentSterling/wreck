## WRECK ESTATE 5.5 gauntlet results

The table shows medians across four fresh processes per version on a shared Linux host running Node 24.24.0. Each run uses the same seed and workload. The order was new/old, old/new, new/old, old/new. The third pair overlapped regression testing. The other runs also include host timing variability. The checks use High detail and the normal simulation limits.

| Stage | 5.4 ms | 5.5 ms |
|---|---:|---:|
| Spawn worker p95 | 10.09 | 3.40 |
| Gallery view p95 | 19.79 | 10.21 |
| Street view p95 | 23.02 | 15.96 |
| Street view p99 | 117.93 | 37.95 |
| Street worker p99 | 111.03 | 110.06 |
| X-ray switch preparation p95 | 77.65 | 15.64 |
| Storm view p95 | 25.35 | 22.07 |
| Storm view maximum | 251.28 | 48.36 |
| Cooldown worker p95 | 44.13 | 31.38 |
| Five replay seeks | 870.31 | 118.38 |
| Reset | 197.93 | 135.61 |

Worker includes input actions, simulation and snapshot transfer preparation. View includes message unpacking, CPU updates to scene geometry, culling and replay recording. X-ray timing starts just before the toggle, after accepting the snapshot, and ends after scene preparation. The maximum row is the median of four individual run maxima. No GPU rasterization or browser frame scheduling is measured. Small chips queued during simultaneous impacts took up to 18 ticks to finish staging. The queue drained before replay in every run.

The signatures match across ten checkpoints in every run, including the final 4,871 detached members, 4,095 failed bonds and 1,095 fractures. See the [method and reproduction commands](../../../README.md#run-the-gauntlet).
