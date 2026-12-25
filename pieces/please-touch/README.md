# Please Touch

A first screen covered in reversible sequins. Stroke it and they turn over; scroll and a brass zip opens on your page.
It is made of three pieces you can also use alone: [`sequins`](../sequins), [`zip`](../zip) and [`snap`](../snap).

```sh
npm install @tachyscope/please-touch @fontsource/shrikhand
```

```html
<section class="pt" id="hero" style="--pt-poster: url(/poster.webp)">
  <div class="pt-view">
    <div class="pt-over" tabindex="0" role="group" aria-label="Sequinned cloth. Press the up or down arrow to stroke it.">
      <h1 class="pt-title">Please<br>touch</h1>
      <div class="pt-pins">
        <div class="pt-label">
          <p>One or two sentences.</p>
          <button class="pt-open" type="button">Unzip</button>
        </div>
      </div>
    </div>
    <div class="pt-under">
      <!-- The next part of your page. Any height, any content. -->
    </div>
  </div>
</section>
```

```ts
import '@fontsource/shrikhand/latin-400.css';
import '@tachyscope/please-touch/please-touch.css';
import { createPleaseTouch } from '@tachyscope/please-touch';

const hero = createPleaseTouch(document.querySelector('#hero')!, { face: '#c1121f' });
hero.write('Hands\non');   // rewrites the headline and the <h1>
hero.dispose();            // call it when the component unmounts
```

Copy `assets/poster.webp` to your public folder, or make your own: it is the picture shown when WebGL 2 is missing.

<!-- params:pleaseTouchParams -->
| Option | Default | Range | What it does |
| --- | --- | --- | --- |
| `face` | `"#c1121f"` | color | Colour of the side you see first. |
| `back` | `"#f7f0e4"` | color | Colour of the side the text is written in. |
| `metal` | `"#d9a441"` | color | Colour of teeth and slider. |
| `tape` | `"#86121f"` | color | Colour of the woven tape the teeth are clamped to. |
| `pull` | `"PULL"` | text | Up to eight characters, stamped into the tab. |
| `font` | `"1em Shrikhand"` | text | CSS font shorthand. Fat faces work best; the size is fitted for you. |
| `folds` | `15` | 0 to 40 px | Depth of the folds in the cloth. |
| `glints` | `0.6` | 0 to 1 | Star-shaped flashes on the sequins that catch a lamp dead on. |
| `memory` | `5` | 0 to 60 s | Seconds before a stroke smooths itself out. 0 keeps strokes forever. |
| `breath` | `0.6` | 0 to 2 | How much the cloth moves when nobody touches it. 0 lets the page go fully idle. |
| `length` | `1.7` | 0.8 to 4 screens | How much scrolling it takes to open the zip. |
<!-- /params -->

## What it does without you

| Situation | Result |
| --- | --- |
| No JavaScript, no WebGL 2, or a lost context | Your `<h1>` over the poster, the label, then your page below. A restored context brings the cloth back. |
| `prefers-reduced-motion` | One still picture of the cloth, no pinned scroll, no breathing. Stroking still works, because you cause it. |
| Slow device | Resolution drops in steps until frames are on time. |
| Zip fully open, off screen, hidden tab | Nothing is drawn. |
| Keyboard | Tab to the cloth, then up or down arrow strokes the headline. The label's button opens the zip and moves focus to your page. |

While the zip is shut, the page under it is `inert`: it cannot be reached by Tab or by a screen reader until it is opened.
Any scroll opens it, and so does the button.
