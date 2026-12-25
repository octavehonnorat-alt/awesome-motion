# Architecture

Decisions of milestone M0, each with what else was considered and the measurement or documented limit that settled it.
Test machine for every number: Apple M5 (8-core GPU), 16 GB, macOS (Darwin 27.2), Chrome 159.0.8154.113, ANGLE Metal. Raw data: `prototypes/*/results.json`, `docs/evidence/`.

## 1. WebGL 2 first, WebGPU for the pieces that need it

| Considered | Why not, or when |
| --- | --- |
| WebGPU only | Not in Firefox stable on Linux and Android, missing on some Android GPUs, marked partial in Safari 26 ([support table](https://caniuse.com/webgpu), [web.dev](https://web.dev/blog/webgpu-supported-major-browsers)). A WebGL 2 path would be needed anyway. |
| Both, for every piece | Two shader languages and two sets of bugs for 1,200 pieces. |
| **WebGL 2, WebGPU per piece** | Chosen. |

Prototype, 1920 x 1080, instanced discs, 4x MSAA, GPU / CPU time per frame:

| Discs | WebGL 2 | WebGPU |
| --- | --- | --- |
| 26,000 | 5.6 / 1.3 ms | 3.9 / 0.2 ms |
| 100,000 | 6.3 to 8.8 / 3.9 ms | 7.2 / 0.2 ms |
| 400,000 | 9.6 to 10.6 / 5 ms | 13 / 0.2 ms |

Full-screen shading at 1080p was level (p50 10 ms against 12 to 14 ms); at 4K WebGPU took 17 to 19 ms against 34 to 37 ms.
**Rule:** a piece uses WebGPU when it simulates more than about 100,000 bodies or needs compute, and then ships a WebGL 2 or still fallback.

## 2. A small kit of our own, no three.js in the core

A minimal three.js r188 bundle is 112 KB brotli with `WebGLRenderer` and 187 KB with `WebGPURenderer` and TSL, before any content (measured with esbuild; three's own figures are in [mrdoob/three.js#36084](https://github.com/mrdoob/three.js/pull/36084)). The hero, its three pieces and the kit together are 23 KB on the wire. A button cannot cost 112 KB.
Pieces with imported models, skinning or a scene graph may depend on three.js, declared in their own `package.json` with the reason.

## 3. One stage per large piece, one shared context for small ones

Browsers cap live WebGL contexts, about 16 per page in Chrome and Safari ([WebKit 156689](https://bugs.webkit.org/show_bug.cgi?id=156689), [Mozilla 1421481](https://bugzilla.mozilla.org/show_bug.cgi?id=1421481)). `Stage` owns a context for a hero or a card. `SharedGL` draws any number of small elements in one hidden context and copies each into its own 2D canvas. The library site will show recordings and go live on demand.

## 4. The page is the source of truth

The `<h1>`, the label and the button are ordinary HTML. The cloth is one function written twice, in GLSL and in JavaScript, so real elements can be pinned to it with a CSS matrix and stay selectable, focusable and translatable. Without WebGL the same markup is a finished static page.
World units are CSS pixels on the z = 0 plane, so layout code and shaders share numbers.

## 5. Sequins: spring on the CPU, hanging on the GPU, light once per sequin

- Flip state is a spring per sequin on the CPU. Only moving sequins are in the queue, so rest costs nothing. Compute was not needed at 24,000 sequins (main thread p95 below 1 ms).
- A transform-feedback pass places and softly lights each sequin once per frame; the colour and glint passes only read that buffer. It replaced five light evaluations per pixel with one and cut the frame from 9.3 to 5.8 ms (p50, `tools/cost.mjs`).
- The number of sequins is capped near 36,000 whatever the screen, because an upright tablet used to get 60,000.

## 6. The clock sleeps

`requestAnimationFrame` runs only while something moves. It stops off screen, in a hidden tab, and when a piece tells the stage it is covered. When frames run late, resolution drops in steps of 15 %, to a floor of half.

## 7. Scroll is native

The hero is pinned with `position: sticky` and reads the scroll position. Nothing hijacks the wheel. CSS scroll-driven animations were considered; they cannot drive a uniform, so the read happens once per frame in JavaScript.

## 8. Plain packages

One npm package per piece, ES modules, TypeScript types, no framework. React, Vue and Svelte adapters come in M3 as thin wrappers over `create…()` and `dispose()`. Built with esbuild and `tsc`; the site uses Vite. Parameters are a typed schema that generates the README tables today and will feed the studio.

## 9. Small elements: one package, one file each

`element({ … })` describes an element and returns its mount function. `Scope` gives it one shared clock that sleeps, springs, pointer and keyboard, canvases, shaders through one shared WebGL context, private CSS, and a list of things to undo. One package with a path per element (`@tachyscope/elements/button/ticket`) replaced one package per piece, which would have meant thousands of `package.json` files.

Helpers: `paint.ts` (2D drawing), `writing.ts` (a single-line alphabet, for type made of rope or neon), `switchable` and `ranged` (native inputs stay in charge), `roam` and `reveal` (followers and entrances), `surface.ts` (a shader that remembers the pointer's trail), `object.ts` (solid objects from distance functions, with studio light and shadow).

## 10. Files that work without installing

`tools/site.mjs` builds each element twice: `e/<kind>/<id>.js`, modules that share one kit, and `one/<id>.js`, a single file with nothing else to load. `tools/site-test.mjs` imports all of them from another origin and pastes the site's own snippets in an empty page.

## Download budgets

Compressed, everything a piece needs, fonts included. DevTools "Fast 4G" is 9 Mbit/s with 165 ms per request ([DebugBear](https://www.debugbear.com/blog/chrome-devtools-network-throttling)): three dependent round trips and start-up leave about 1.5 s of the 2.5 s target, or 1.6 MB. Budgets take well under that, because real networks are worse.

| Category | Before the first meaningful frame | In total |
| --- | --- | --- |
| UI components, shaders and materials, 2D animation | 40 KB | 80 KB |
| Typography, transitions, particles and fluids | 60 KB | 150 KB |
| Scroll storytelling, experimental interaction | 150 KB | 600 KB |
| Interactive 3D objects, advanced 3D animation | 400 KB | 1.5 MB |
| Cinematic heroes | 250 KB | 1.5 MB |
| Procedural environments | 250 KB | 1 MB |
| Immersive experiences | 800 KB | 4 MB |

The first hero uses 81 KB in total.
