# Tachyscope

483 moving elements and 15 responsive hero templates for ordinary web pages.

**See them all: https://octavehonnorat-alt.github.io/awesome-motion/**

## Explore the collection

Use the category filters or press `/` to search. Bookmark an element or a hero to keep it in Saved in this browser. Open an element by name to change its colors and motion.

The illustrated collection pairs 20 original drawings with ten roles per drawing. Find a matching object, button, loader, surface, switch, pointer follower, slider, card, headline and reveal by searching for the same name, such as `Saturn`. Palettes are separate settings.

## Start with a hero

Open [Heroes](https://octavehonnorat-alt.github.io/awesome-motion/#heroes) and select a preview. The links under the design open its individual components. **Copy HTML** uses modules hosted by the gallery. **Download HTML** includes the CSS and JavaScript for offline use. The original [Please touch](https://octavehonnorat-alt.github.io/awesome-motion/please-touch/) experiment is still available.

## Use one element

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

Run `npm ci`, then `npm run dev`. To test the downloadable files, run `npm run site` and serve `dist/site` over HTTP. The build writes one standalone HTML document per template to `dist/site/heroes/`.

Run `npm run typecheck`, `npm run build` and `node tools/site-test.mjs` after building the site. On Linux, set `CHROME_PATH` to a Chromium executable for the browser checks.

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to add an element. [ARCHITECTURE.md](ARCHITECTURE.md) explains the kit, [KNOWN_ISSUES.md](KNOWN_ISSUES.md) lists what has not been tested.
