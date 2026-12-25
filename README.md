# Tachyscope

226 moving elements for ordinary web pages: buttons, loaders, animated type, switches, sliders, cards, solid objects, living surfaces.

**See them all: https://octavehonnorat-alt.github.io/awesome-motion/**

## Use one

No framework, no build step. Your HTML stays what it was; the element dresses it.

```html
<button type="button">Book a seat</button>

<script type="module">
import ticket from 'https://octavehonnorat-alt.github.io/awesome-motion/e/button/ticket.js';

ticket(document.querySelector('button'), { ink: '#25408f' });
</script>
```

For a site in production, press "Download the file" on the element's page and host that one file yourself (8 to 12 KB gzipped, nothing else to load).
The packages are not on npm yet.

```js
const t = ticket(el, options);
t.set({ ink: '#0b6b62' }); // change options at any time
t.dispose();               // put the original HTML back
```

Elements sleep when they are off screen, slow down for visitors who ask for less motion, and fall back to a plain style without WebGL.

## Licence

Free in any site, commercial work included. You may change and fork them. You may not sell the elements on their own or as a pack. See [LICENSE](LICENSE). This is a source-available licence, not an OSI open source one.

## Work on it

`npm install`, then `npm run dev`. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add an element. [ARCHITECTURE.md](ARCHITECTURE.md) explains the kit, [KNOWN_ISSUES.md](KNOWN_ISSUES.md) lists what has not been tested.
