<a href="https://octavehonnorat-alt.github.io/awesome-motion/"><img src="docs/media/reel.webp" width="100%" alt="A wheel of moving elements turns in front of you: an octopus menu, a cable car slider, a chameleon colour field, biscuits you can eat, an audience, a drawbridge switch, a jelly and a wall of sequins"></a>

# Tachyscope

<!-- count -->623<!-- /count --> moving elements and <!-- heroes -->60<!-- /heroes --> responsive hero templates for ordinary web pages. Buttons, loaders, headlines, switches, sliders, cards, solid objects and living surfaces, each in one small file, drawn entirely in code.

**[Try them all in the library](https://octavehonnorat-alt.github.io/awesome-motion/)**

Everything moving on this page is a recording of the real elements. In the library you can touch them, change their colours and copy the code. Filter by category or press `/` to search, and bookmark what you like: it stays under Saved in your browser.

<a href="https://github.com/octavehonnorat-alt/awesome-motion"><img src="docs/media/star.webp" width="100%" alt="Enjoying the show? Give it a star. It is how other people find it. A sleepy star is pressed, lights up, and the audience applauds."></a>

The star button is at the top right of this page. It costs nothing, it tells us to keep going, and it puts the project in front of the next person who needs a better button.

## Use one element

No framework, no build step. Your HTML stays what it was; the element dresses it.

```html
<button type="button">Book a seat</button>

<script type="module">
import ticket from 'https://octavehonnorat-alt.github.io/awesome-motion/e/button/ticket.js';

ticket(document.querySelector('button'), { ink: '#25408f' });
</script>
```

For a site in production, press "Download the file" on the element's page and host that one file yourself (8.5 to 14.0 KB gzipped, nothing else to load). The packages are not on npm yet.

```js
const t = ticket(el, options);
t.set({ ink: '#0b6b62' }); // change options at any time
t.dispose();               // put the original HTML back
```

## Start with a hero

Open [Heroes](https://octavehonnorat-alt.github.io/awesome-motion/#heroes) and select a preview. The links under the design open its individual elements. **Copy HTML** uses modules hosted by the gallery. **Download HTML** includes the CSS and JavaScript for offline use. The original [Please touch](https://octavehonnorat-alt.github.io/awesome-motion/please-touch/) experiment is still available.

[Explore the 3D collection](https://octavehonnorat-alt.github.io/awesome-motion/#3d) or see [how the objects work in a hero](https://octavehonnorat-alt.github.io/awesome-motion/#heroes/3d). Drag an object, turn it with the left and right arrows or press Home to return to the original view. Try different finishes with the swatches. In the element inspector, set a starting angle in degrees to include it in the copied snippet. Each model is built in JavaScript and uses WebGL 2 with a simpler Canvas fallback. There is no separate model or texture file.

Browse [product launches inspired by Apple](https://octavehonnorat-alt.github.io/awesome-motion/#heroes/apple), [software](https://octavehonnorat-alt.github.io/awesome-motion/#heroes/Software) or [editorial designs](https://octavehonnorat-alt.github.io/awesome-motion/#heroes/Editorial). The product names and specifications are illustrative. Company names in the filters refer to design influences.

## The families

<!-- families -->
<table>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#button"><img src="docs/media/button.webp" width="100%" alt="Buttons: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#button">Buttons</a></b>, 64<br>Things that pay you back for pressing them. All are real buttons or links underneath.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#loader"><img src="docs/media/loader.webp" width="100%" alt="Loaders: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#loader">Loaders</a></b>, 55<br>Small machines to watch while something else happens.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#type"><img src="docs/media/type.webp" width="100%" alt="Text: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#type">Text</a></b>, 57<br>Your words, written in materials. The text stays text: it can be read out, searched and copied.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#object"><img src="docs/media/object.webp" width="100%" alt="Objects: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#object">Objects</a></b>, 60<br>Solid things in studio light and small illustrated characters. There is no model to download.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#surface"><img src="docs/media/surface.webp" width="100%" alt="Surfaces: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#surface">Surfaces</a></b>, 52<br>Backgrounds that answer the pointer.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#toggle"><img src="docs/media/toggle.webp" width="100%" alt="Switches: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#toggle">Switches</a></b>, 46<br>On and off, with consequences. Each one answers to the space bar.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#slider"><img src="docs/media/slider.webp" width="100%" alt="Sliders: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#slider">Sliders</a></b>, 45<br>A native range input stays in charge. What it looks like is another matter.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#card"><img src="docs/media/card.webp" width="100%" alt="Cards: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#card">Cards</a></b>, 47<br>Paper, plastic and card stock to put your content on.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#cursor"><img src="docs/media/cursor.webp" width="100%" alt="Followers: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#cursor">Followers</a></b>, 46<br>They live in an area of your page and go where the pointer goes.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#reveal"><img src="docs/media/reveal.webp" width="100%" alt="Reveals: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#reveal">Reveals</a></b>, 46<br>Something in front of your content, and a good reason for it to leave.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#number"><img src="docs/media/number.webp" width="100%" alt="Numbers: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#number">Numbers</a></b>, 27<br>Figures and charts with some weight to them.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#feedback"><img src="docs/media/feedback.webp" width="100%" alt="Feedback: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#feedback">Feedback</a></b>, 27<br>Messages, progress and alerts that get noticed.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#field"><img src="docs/media/field.webp" width="100%" alt="Fields: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#field">Fields</a></b>, 25<br>Inputs that react to what is typed into them.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#menu"><img src="docs/media/menu.webp" width="100%" alt="Menus: three of them, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#menu">Menus</a></b>, 26<br>Ways to choose from a few things.</td>
</tr>
</table>
<!-- /families -->

Twenty original drawings come as matching sets: one object, button, loader, surface, switch, follower, slider, card, headline and reveal for each. Search for a name, such as `Saturn`, to find all ten. Palettes are separate settings and are not counted.

## What they have in common

- **They are still HTML.** A slider is an `<input type="range">`, a switch is a real button or checkbox, a headline can be read out, searched and copied.
- **They sleep.** An element that is off screen, or has nothing left to do, stops drawing.
- **They calm down.** Visitors who ask their system for less motion get less motion.
- **They fall back.** Without WebGL the solid ones become a plain, styled version of themselves.

Checked by scripts in Chrome and in WebKit on one Mac. Firefox, real phones and screen readers are not tested yet; [KNOWN_ISSUES.md](KNOWN_ISSUES.md) has the whole list.

## Licence

Free in any site, commercial work included. You may change and fork them. You may not sell the elements on their own or as a pack. See [LICENSE](LICENSE). This is a source-available licence, not an OSI open source one.

## Work on it

Run `npm ci`, then `npm run dev`. To test the downloadable files, run `npm run site` and serve `dist/site` over HTTP. The build writes one standalone HTML document per template to `dist/site/heroes/`.

Run `npm run typecheck`, `npm run build` and `node tools/site-test.mjs` after building the site. On Linux, set `CHROME_PATH` to a Chromium executable for the browser checks.

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to add an element, [ARCHITECTURE.md](ARCHITECTURE.md) explains the kit. Got an idea for an element, or found one that misbehaves? [Open an issue](https://github.com/octavehonnorat-alt/awesome-motion/issues).
