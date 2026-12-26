# Known issues

## Untested
- Browsers: Firefox, Edge, and Safari itself. Chrome 159 was tested fully; the elements and the library page were also opened in macOS WebKit, Safari's engine, without a full test.
- Devices: every phone and tablet (sizes and touch were emulated in desktop Chrome), Windows, Linux, Android, iOS, any GPU but the Apple M5, displays above 60 Hz.
- Screen readers. Structure, labels and focus order were checked by script only.

## Please Touch
- Craft score is 91 by our own assessment; the target is 95.
- With the GPU at its low clock, a stroke can cost up to 18 ms when drawn alone. No frame was missed on screen. See [BENCHMARKS.md](BENCHMARKS.md).
- Without WebGL the label still says to stroke the sequins, because it is your text. Write a label that is true in both cases if that matters to you.
- After a lost context the cloth takes one to two seconds to return. The static page shows meanwhile.
- If the headline font takes more than 1.2 s, the headline is first written in a fallback font, then rewritten.

## Elements
- 609 exist; the target is thousands. 200 of them are 20 drawings in ten roles each, so they are less distinct from one another than the rest. Colourways are presets and are not counted.
- Frames were measured one element to a page, four pages at once, on a fast computer. In a full run one or two elements, not the same ones each time, show a single slow frame that does not come back when they are measured alone. Slower machines are unknown.
- Followers wander by themselves on touch screens; nobody has tried them on a real phone.
- No automatic test of the keyboard for every element, only of names and native controls.

## Project
- The site and the source are public on GitHub; nothing is on npm. `tachyscope` was free on npm on 25 December 2026; the `@tachyscope` scope has not been reserved or checked.
- No React, Vue or Svelte adapter yet (M3). No CI yet (M2).
