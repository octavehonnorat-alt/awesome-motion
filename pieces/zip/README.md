# Zip

A metal zip that closes over any element and opens with the scroll, a drag or a number.

```sh
npm install @tachyscope/zip
```

```ts
import { createZip } from '@tachyscope/zip';

// Covers the host. Its own content is what the zip reveals.
const zip = createZip(document.querySelector('#card')!, { cloth: '#25408f' });
zip.stage.ready.then(() => zip.set(0.5));   // 0 closed, 1 gone
// or tie it to a tall element: createZip(host, { track })
zip.dispose();
```

<!-- params:zipParams -->
| Option | Default | Range | What it does |
| --- | --- | --- | --- |
| `position` | `0.5` | 0.05 to 0.95 | Where the zip runs, as a fraction of the width. |
| `tilt` | `0` | -20 to 20 deg | Lean of the zip from vertical. |
| `rest` | `0.16` | 0 to 0.6 | How far down the slider sits before anything is scrolled. Above 0 the top is already parted. |
| `scale` | `0` | 0 to 3 | Size of teeth and slider. 0 picks one from the size of the element. |
| `metal` | `"#d9a441"` | color | Colour of teeth and slider. |
| `tape` | `"#86121f"` | color | Colour of the woven tape the teeth are clamped to. |
| `cloth` | `"#8f1220"` | color | Colour of the cloth when the zip is used on its own. |
| `pull` | `"PULL"` | text | Up to eight characters, stamped into the tab. |
| `shadow` | `1` | 0 to 1 | Shadow the cloth throws on the page underneath. |
<!-- /params -->
