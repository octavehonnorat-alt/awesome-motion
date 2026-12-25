# Snap

Turns a button or a link you already have into a leather strap with a press stud.

```sh
npm install @tachyscope/snap
```

```ts
import { createSnap } from '@tachyscope/snap';

// Works on an existing <button> or <a>. Leave about 1.6 times its height free on the right for the stud.
const snap = createSnap(document.querySelector('button')!, { strap: '#a3182a' });
snap.dispose();
```

<!-- params:snapParams -->
| Option | Default | Range | What it does |
| --- | --- | --- | --- |
| `strap` | `"#f4e9dc"` | color | Colour of the leather. |
| `stitch` | `"#a3182a"` | color | Colour of the thread. |
| `metal` | `"#d9a441"` | color | Colour of the cap. |
| `lift` | `0.55` | 0 to 1 | How far the strap opens under the pointer. |
| `grain` | `0.5` | 0 to 1 | Depth of the leather grain. |
<!-- /params -->
