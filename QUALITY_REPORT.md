# Quality report

## Please Touch (M1 hero), 25 December 2026

Built from three pieces that also work alone: `sequins`, `zip`, `snap`. Evidence in `docs/evidence/`.

### Gates

| Gate | Result | Evidence |
| --- | --- | --- |
| Complete | Pass. No console errors in any test | `desktop-*.jpg`, `mobile-*.jpg`, `button-states.png` |
| Fast | Pass on this machine, headroom not proven | [BENCHMARKS.md](BENCHMARKS.md) |
| Well-behaved | Pass | `life.json` |
| Resilient | Pass, 14 of 14 cases, checked on pixels | `resilience.json`, `no-webgl.jpg` |
| Accessible | Pass: keyboard, real text, reduced motion, contrast. No screen reader was run | `contrast.json`, `reduced-motion.jpg` |
| Integrable | Pass: clean Vite project in strict TypeScript, and plain HTML with an import map | `install.json`, `install-*.jpg` |
| Craft at 95, nothing under 90 | **Not reached: 91** | below |

Contrast: letters on typical cloth 6.7:1, on the brightest tenth 3.1:1 (large text needs 3:1); label 10.8:1; button 6.5:1; page 11.4:1.

### Craft score: our own assessment, not a jury's

| Criterion | Weight | Score | Compared with, and what still separates us |
| --- | --- | --- | --- |
| Visual excellence | 30 % | 90 | [Oryzo by Lusion](https://oryzo.ai/). Its light is richer: real bounce, depth of field, objects at several distances. Our cloth is one plane in sharp focus from edge to edge |
| Originality | 25 % | 90 | [Lando Norris by OFF+BRAND](https://landonorris.com/). Sequin walls and scroll zips both exist (below); ours is the join: one cloth, and a live page inside it |
| Motion | 25 % | 92 | Same. The opening is ours at its best; the cloth leaves the screen a little fast to be enjoyed |
| Interaction | 20 % | 93 | Oryzo. Stroking, dragging, scrolling and keys all do something physical. It is silent |
| **Overall** | | **91** | |

Both sites were opened in Chrome and looked at the same day, first screens only.
**Comparable work, so not claimed as new:** [a reversible sequin wall](https://github.com/jerrypm/threejs-100-website-effects), [sequins on CodePen](https://codepen.io/cubeghost/pen/vLaQOG), [zips](https://codepen.io/Mobius1/pen/YoORyj) [on CodePen](https://codepen.io/josetxu/pen/OJWoRvG).

### Last critique round

| Seat | Weakest thing found | Done |
| --- | --- | --- |
| Creative director | Bright folds fought the headline (2.4:1) | Red rolls off earlier, silver is brighter: 3.1:1 |
| 3D and motion artist | Stitches fused round the button's right end | Seam measured along its own length |
| Graphics engineer | The headline vanished when the window was resized or a phone turned: the buffer was filled before the letters were computed | Fixed, and tested on pixels |
| Performance engineer | 60,000 sequins on an upright tablet | Capped near 36,000 |
| Maintainer | The install test read memory, not the screen, so it passed on a blank cloth | It now reads pixels. `npm test` runs both suites |

The round found things worth fixing, so by our own rule another is due. Candidates: depth of field on the far folds, a slower exit for the cloth, optional sound.

## 609 elements, 26 December 2026

The table was run on 409 elements on 25 December and on the 200 illustrated ones on 26 December, after both were merged. WebKit and the site test were run on all 609 together, the site test with the 15 hero exports.

`tools/check.mjs`, Chrome 159, Apple M5, real GPU (ANGLE Metal). Zero problems in the last run.

| Check | What was done |
| --- | --- |
| Life | Mounted, used and disposed ten times each. Original HTML back, no style sheet left, clock asleep |
| Less motion | Mounted and used with `prefers-reduced-motion` |
| No WebGL | Mounted without it, size kept |
| Names | Every control has a name for assistive technology |
| Reach | Every link, button and field that shows, and every part with a pointer cursor, is really under the pointer (`elementFromPoint`), not only reachable by a scripted event |
| Rest | Clock asleep when off screen |
| Loaders | Still running after they have been mounted for a while |
| Frames | 95th percentile under 20 ms while used, one element to a page. An empty page reads 17.6 ms the same way. Chrome's frame cap was off, because the laptop was on a low battery; a slow reading is repeated three times alone |
| Import | Each loaded two ways from another origin; one pasted snippet per kind |
| WebKit | Mounted, drawn and disposed in the WebKit of macOS (`tools/webkit-check.sh`). Pictures looked at for the page and ten elements |

Every element was looked at on contact sheets. **They have not been scored for craft**, and the hero's 91 says nothing about them.

## Interactive product studies and 60 hero templates

The 12 product studies, Arrow shift and Floating frame passed the lifecycle, reduced motion, no-WebGL, name, reach and off-screen checks in `tools/check.mjs part=checks` under Chromium with SwiftShader. The hardware frame timings in the previous section apply only to that earlier collection.

All 45 new templates were reviewed at 1,000 pixels wide. Text bounds were checked across all 60 templates at widths of 320, 390, 640, 641, 768, 1,000 and 1,440 pixels. The product inspector was also checked at 390 and 1,366 pixels, including the starting angle in the copied snippet.

For the product studies, a geometry check compared projected vertices against the canvas edges over a full turn at 25 vertical tilts. This caught a lamp cord, part of the helix and the top of the phone leaving the frame. All 12 fit after adjustment. Six objects sharing a WebGL context were turned through 180 degrees after simulated context loss. All six returned to the original pixels when reset.
