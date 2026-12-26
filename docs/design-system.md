# Design system

The gallery is a workbench for trying real, reusable elements. Let each sample keep its own art direction. Everyday objects, small scenes and illustrations can live together against neutral gallery chrome.

| Role | Colours |
| --- | --- |
| Ink | `#19191c` |
| Page | `#faf9f6` |
| Active navigation and mark | `#ff572c` |
| Masthead | `#cbbfff` |
| Borders | `#dcdcd7` |

**Type.** Use Hanken Grotesk for the gallery, an italic serif for the masthead accent and system fonts in exported heroes. Elements inherit their host's font.

**Colourways.** Ten in `site/colourways.ts`. They change hue and strength at constant lightness. They are presets and never counted as elements.

**Movement.** Use springs for what a hand moves and gravity for what falls. Respect reduced motion, sleep off screen and always clean up on disposal.

**Gallery.** All categories share a responsive grid. The first items are hand-picked and the remaining kinds are mixed. The sample is interactive. Its caption opens the inspector.

**Illustrations.** Each drawing in `packages/elements/src/prints.ts` has a 100-unit box, a motion path and an animated pose. The ten interactions in `press.ts` use the same print at different scales. Each entry has its own sample HTML, settings and import path.

**Heroes.** Each composition in `site/heroes.ts` or `site/editions.ts` combines two or three elements. Use container units in `site/heroes.css` and `site/editions.css` to respond to the width of the host. Preview, copy and download all use the same markup. Keep illustrated interfaces and posters in `site/artwork.ts` so standalone exports work offline.

**3D objects.** Use `product` in `packages/elements/src/turntable.ts` to build a mesh around the origin with Y pointing up. Reserve the adjustable finish for the body or a visible accent. Separate rubber, metal and optical glass keep their material when the finish changes. Check the reverse side, top and silhouette during a turn. Allow enough space for the finish controls below the model.
