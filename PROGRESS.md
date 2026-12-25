# Progress

Read this first, then resume at the next action.

**Next action:** next batch of elements. Kinds with the fewest: cursor 13, number 13, card 14, field 14, menu 14, object 14, reveal 15. The owner wants thousands; 257 exist.

**Where things stand, 25 December 2026**
- M0 and M1 done (hero "Please touch", kept by the owner).
- 257 elements in one package, `@tachyscope/elements`, one file each. They pass `tools/check.mjs`.
- Library site rebuilt and published on GitHub Pages from the `gh-pages` branch, at the owner's request. The source is on `main`, committed and pushed by the owner on 25 December 2026. Check `git status -sb` for commits that are not pushed yet.
- Not on npm. Ask before publishing there, spending, creating accounts or changing scope.
- Owner's direction: small elements first, heroes assembled from them, immersive experiences last; no questions between batches.

**Publish the site:** `node tools/site.mjs && node tools/site-test.mjs`, then `sh tools/publish.sh`.

**Add a batch:** write sections headed `//# kind/id` in one file, `node tools/unpack.mjs < file`, `node tools/registry.mjs`, `node tools/look.mjs ids=…`, look at the pictures, then `npm run check` with the dev server on port 5201.

**Layout**
- `packages/tachyscope` the kit; `packages/elements` the elements; `pieces/*` the pieces; `site` the demo page; `prototypes` the M0 comparisons.
- `npm run dev` serves the demo. `npm run build` builds packages and README tables. `npm run site` builds `dist/site`, which the tests and measurements use.
- `npm test` runs `tools/resilience.mjs` (headline on pixels, 14 cases) and `tools/install-test.mjs`. `tools/measure.mjs fps|load|life`, `tools/contrast.mjs`, `tools/cost.mjs` and `tools/shot.mjs` measure and capture. They need Chrome.

**Learned the hard way**
- On a low battery Chrome halves its frame rate: every page reads 33 ms, even an empty one. `tools/check.mjs` measures without that cap, next to an empty page.
- The library page packs its own grid (`fill` in `site/library.ts`) and shrinks tall pieces (`fit`), so a room never ends on a hole and a piece never covers its name.
- Look at the room headings too: they are clipped by the header, so a letter that goes below the line needs room (`--drop` in `site/library.ts`).
- A covered WebKit window stops drawing: an empty picture is not a bug in the page. `tools/webkit.swift` turns that off.
- `pen({ box, pad })`: the box includes the padding on both sides.
- Check pixels, not state: the sequins were right in memory and missing on screen.
- Pause every other page that uses the GPU before measuring frames.
- Drawing one frame at a time keeps the GPU at a low clock; read cost and display cadence together.

[ROADMAP](ROADMAP.md) · [ARCHITECTURE](ARCHITECTURE.md) · [QUALITY_REPORT](QUALITY_REPORT.md) · [BENCHMARKS](BENCHMARKS.md) · [KNOWN_ISSUES](KNOWN_ISSUES.md) · [ASSET_PROVENANCE](ASSET_PROVENANCE.md)
