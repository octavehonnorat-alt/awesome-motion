# Sequins

A surface of reversible sequins that writes any word, logo or drawing.

```sh
npm install @tachyscope/sequins
```

```ts
import { createSequins } from '@tachyscope/sequins';

// The host needs a size and position: relative.
const sequins = createSequins(document.querySelector('#cloth')!, { text: 'Bonjour' });
sequins.write('Ciao');
sequins.dispose();
```

<!-- params:sequinsParams -->
| Option | Default | Range | What it does |
| --- | --- | --- | --- |
| `text` | `"HELLO"` | text | Written in turned-over sequins. Use \n for a new line. |
| `font` | `"900 1em system-ui"` | text | CSS font shorthand. Fat faces work best; the size is fitted for you. |
| `face` | `"#c1121f"` | color | Colour of the side you see first. |
| `back` | `"#f7f0e4"` | color | Colour of the side the text is written in. |
| `size` | `0` | 0 to 40 px | Diameter. 0 picks a size from the width of the element. |
| `brush` | `58` | 10 to 240 px | Radius of the hand. |
| `memory` | `5` | 0 to 60 s | Seconds before a stroke smooths itself out. 0 keeps strokes forever. |
| `folds` | `15` | 0 to 40 px | Depth of the folds in the cloth. |
| `gloss` | `0.85` | 0 to 1 | From brushed to mirror. |
| `glints` | `0.7` | 0 to 1 | Star-shaped flashes on the sequins that catch a lamp dead on. |
<!-- /params -->
