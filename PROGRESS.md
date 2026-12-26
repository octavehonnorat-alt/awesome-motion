# Progress

Read this first, then resume at the next action.

**Next action:** next batch of elements. Kinds with the fewest: field 25, slider 25, card 26, cursor 26, menu 26, reveal 26, toggle 26, feedback 27, number 27. The owner wants thousands; 409 exist. On 25 December 2026 the owner asked for no winter or Christmas theme in the batch being written.

**Where things stand, 25 December 2026**
- M0 and M1 done (hero "Please touch", kept by the owner).
- 409 elements in one package, `@tachyscope/elements`, one file each. They pass `tools/check.mjs`.
- Library site rebuilt and published on GitHub Pages from the `gh-pages` branch, at the owner's request. It shows all 409. The source on `main` stops at 283 elements until the last five batches, the new README and `docs/media` are committed and pushed. Check `git status -sb` for commits that are not pushed yet.
- Not on npm. Ask before publishing there, spending, creating accounts or changing scope.
- Owner's direction: small elements first, heroes assembled from them, immersive experiences last; no questions between batches.

**Publish the site:** `node tools/site.mjs && node tools/site-test.mjs`, then `sh tools/publish.sh`.

**Film the showreel:** with the dev server on port 5201, `node tools/reel.mjs fps=20` writes one exact picture per frame of `site/reel/` (`fps=60 dpr=1.5` for 1080p). ffmpeg then makes `captures/tachyscope-reel.gif` and `.mp4`. The page is not part of the published site.

**Refresh the GitHub page:** `node tools/readme.mjs` rewrites the count and the table of families in the README; `sh tools/media.sh` films the banner, the families and the star again into `docs/media` (dev server on port 5201, about a minute). `node tools/readme.mjs` first, then look at the page as GitHub draws it.

**Add a batch:** write sections headed `//# kind/id` in one file, `node tools/unpack.mjs < file`, `node tools/registry.mjs`, `node tools/look.mjs ids=…`, look at the pictures, then `npm run check` with the dev server on port 5201. Quicker: `node tools/check.mjs part=checks slice=1/3` (2/3, 3/3), two at a time, because three ask too much of the dev server; then `part=frames` alone, and no file saved meanwhile, since Vite reloads the page.

**Layout**
- `packages/tachyscope` the kit; `packages/elements` the elements; `pieces/*` the pieces; `site` the demo page; `prototypes` the M0 comparisons.
- `npm run dev` serves the demo. `npm run build` builds packages and README tables. `npm run site` builds `dist/site`, which the tests and measurements use.
- `npm test` runs `tools/resilience.mjs` (headline on pixels, 14 cases) and `tools/install-test.mjs`. `tools/measure.mjs fps|load|life`, `tools/contrast.mjs`, `tools/cost.mjs` and `tools/shot.mjs` measure and capture. They need Chrome.

**Learned the hard way**
- On a low battery Chrome halves its frame rate: every page reads 33 ms, even an empty one. `tools/check.mjs` measures without that cap, next to an empty page.
- The library page packs its own grid (`fill` in `site/library.ts`) and shrinks tall pieces (`fit`), so a room never ends on a hole and a piece never covers its name.
- Look at the room headings too: they are clipped by the header, so a letter that goes below the line needs room (`--drop` in `site/library.ts`).
- A covered WebKit window stops drawing: an empty picture is not a bug in the page. `tools/webkit.swift` turns that off.
- A `loop` must return true to go on. A loader that returns nothing draws one picture and stops; `tools/check.mjs` now fails on that.
- Text made with `writing()` has its own pointer, `t.x`, `t.y` and `t.near`, in the units of the letters. `s.x` is the element's.
- `pen({ box, pad })`: the box includes the padding on both sides.
- Check pixels, not state: the sequins were right in memory and missing on screen.
- Pause every other page that uses the GPU before measuring frames.
- Drawing one frame at a time keeps the GPU at a low clock; read cost and display cadence together.

[ROADMAP](ROADMAP.md) · [ARCHITECTURE](ARCHITECTURE.md) · [QUALITY_REPORT](QUALITY_REPORT.md) · [BENCHMARKS](BENCHMARKS.md) · [KNOWN_ISSUES](KNOWN_ISSUES.md) · [ASSET_PROVENANCE](ASSET_PROVENANCE.md)
