# Benchmarks

Machine: Apple M5 (8-core GPU), 16 GB, macOS (Darwin 27.2). Browser: Chrome 159.0.8154.113, headless with the real GPU; reported renderer `ANGLE (Apple, ANGLE Metal Renderer: Apple M5)`. Built site, 25 December 2026. Nothing above 60 frames per second was measured, so none is claimed.

## Please Touch: frames

`node tools/measure.mjs fps out.json [1470x956@2]`. Three activities of five seconds: cloth breathing, a hand stroking, the zip opening and closing.

**On screen** (time between frames at 60 Hz, quality governor on; one refresh is 16.7 ms and the browser's clock rounds to 0.1 ms):

| Size | Run | p95 breathing / stroking / unzipping | Frames missed | Resolution |
| --- | --- | --- | --- | --- |
| 1920 x 1080, ratio 1 | 1 | 16.7 / 16.7 / 16.8 ms | 0 / 0 / 1 of about 300 each | full |
| 1920 x 1080, ratio 1 | 2 | 16.7 / 16.8 / 16.8 ms | 0 / 0 / 1 | full |
| 1470 x 956, ratio 2, drawn at 2480 x 1613 | 1 | 16.7 / 16.7 / 16.7 ms | 0 / 0 / 1 | full |

**Cost of one frame** (drawn one at a time, waiting for the GPU after each, main thread and GPU added):

| Size | Run | p50 / p95 breathing | p50 / p95 stroking | p50 / p95 unzipping |
| --- | --- | --- | --- | --- |
| 1920 x 1080 | 1 | 12.5 / 14.0 | 15.6 / **17.6** | 5.6 / **17.1** |
| 1920 x 1080 | 2 | 11.9 / 13.8 | 15.6 / **17.6** | 9.8 / **17.1** |
| 1470 x 956 @2 | 1 | 11.2 / 12.8 | 11.8 / **17.8** | 7.7 / 8.9 |

These do not contradict each other. Drawing one frame at a time leaves the GPU idle in between, so it stays at a low clock. In an earlier run identical frames fell from 13 to 5.3 ms halfway through and stayed there, and Retina, with twice the pixels, costs no more than 1080p. Main thread: p95 0.8 ms or less.
**What this does not prove** is headroom: with the GPU at its low clock a stroke can cost more than one refresh. A weaker GPU will rely on the governor.

Tasks over 50 ms: none while loading, none after.

## Please Touch: loading

`node tools/measure.mjs load`. Fast 4G as DevTools defines it (9 Mbit/s, 165 ms), cold cache, local server, processor not slowed. Three runs.

| | Run 1 | Run 2 | Run 3 |
| --- | --- | --- | --- |
| First paint | 0.41 s | 0.38 s | 0.38 s |
| Cloth live | 0.56 s | 0.40 s | 0.40 s |
| Headline fully written | 2.07 s | 2.07 s | 2.07 s |
| Transferred | 81 KB | 81 KB | 81 KB |

A real server adds DNS, TLS and distance, which this does not include.

## Please Touch: life in the page

`node tools/measure.mjs life`. 60 frames per second visible, **0** when the cloth has left, back to drawing on return. Ten mounts and unmounts: heap 2.28 to 2.41 MB, listeners 58 to 58, nodes 124 to 124, canvases 0 to 0, no errors.

## Prototypes of M0

See [ARCHITECTURE.md](ARCHITECTURE.md) and `prototypes/*/results.json`.
