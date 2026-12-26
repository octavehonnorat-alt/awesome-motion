<a href="https://octavehonnorat-alt.github.io/awesome-motion/"><img src="docs/media/reel.webp" width="100%" alt="A wheel of moving elements turns in front of you: an octopus menu, a cable car slider, a chameleon colour field, biscuits you can eat, an audience, a drawbridge switch, a jelly and a wall of sequins"></a>

# Tachyscope

<!-- count -->409<!-- /count --> moving elements for ordinary web pages. Buttons, loaders, headlines, switches, sliders, cards, solid objects and living surfaces, each in one small file, drawn entirely in code.

**[Try them all in the library](https://octavehonnorat-alt.github.io/awesome-motion/)**

Everything moving on this page is a recording of the real elements. In the library you can touch them, change their colours and copy the code.

<a href="https://github.com/octavehonnorat-alt/awesome-motion"><img src="docs/media/star.webp" width="100%" alt="Enjoying the show? Give it a star. It is how other people find it. A sleepy star is pressed, lights up, and the audience applauds."></a>

The star button is at the top right of this page. It costs nothing, it tells us to keep going, and it puts the project in front of the next person who needs a better button.

## Use one

No framework, no build step. Your HTML stays what it was; the element dresses it.

```html
<button type="button">Book a seat</button>

<script type="module">
import ticket from 'https://octavehonnorat-alt.github.io/awesome-motion/e/button/ticket.js';

ticket(document.querySelector('button'), { ink: '#25408f' });
</script>
```

For a site in production, press "Download the file" on the element's page and host that one file yourself (8 to 12 KB gzipped, nothing else to load). The packages are not on npm yet.

```js
const t = ticket(el, options);
t.set({ ink: '#0b6b62' }); // change options at any time
t.dispose();               // put the original HTML back
```

## The families

<!-- families -->
<table>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#button"><img src="docs/media/button.webp" width="100%" alt="Three of the buttons, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#button">Buttons</a></b>, 43<br>Things that pay you back for pressing them. All are real buttons or links underneath.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#loader"><img src="docs/media/loader.webp" width="100%" alt="Three of the loaders, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#loader">Loaders</a></b>, 35<br>Small machines to watch while something else happens. None of them is a spinning circle.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#type"><img src="docs/media/type.webp" width="100%" alt="Three of the headlines, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#type">Headlines</a></b>, 37<br>Your words, written in materials. The text stays text: it can be read out, searched and copied.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#object"><img src="docs/media/object.webp" width="100%" alt="Three of the objects, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#object">Objects</a></b>, 28<br>Solid things in studio light, drawn from formulas. There is no model to download.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#surface"><img src="docs/media/surface.webp" width="100%" alt="Three of the surfaces, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#surface">Surfaces</a></b>, 32<br>Backgrounds that remember where you touched them.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#toggle"><img src="docs/media/toggle.webp" width="100%" alt="Three of the switches, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#toggle">Switches</a></b>, 26<br>On and off, with consequences. Each one answers to the space bar.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#slider"><img src="docs/media/slider.webp" width="100%" alt="Three of the sliders, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#slider">Sliders</a></b>, 25<br>A native range input stays in charge. What it looks like is another matter.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#card"><img src="docs/media/card.webp" width="100%" alt="Three of the cards, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#card">Cards</a></b>, 26<br>Paper, plastic and card stock to put your content on.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#cursor"><img src="docs/media/cursor.webp" width="100%" alt="Three of the followers, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#cursor">Followers</a></b>, 26<br>They live in an area of your page and go where the pointer goes.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#reveal"><img src="docs/media/reveal.webp" width="100%" alt="Three of the reveals, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#reveal">Reveals</a></b>, 26<br>Something in front of your content, and a good reason for it to leave.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#number"><img src="docs/media/number.webp" width="100%" alt="Three of the numbers, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#number">Numbers</a></b>, 27<br>Figures and charts with some weight to them.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#feedback"><img src="docs/media/feedback.webp" width="100%" alt="Three of the replies, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#feedback">Replies</a></b>, 27<br>Messages, progress and alerts that get noticed.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#field"><img src="docs/media/field.webp" width="100%" alt="Three of the fields, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#field">Fields</a></b>, 25<br>Inputs that react to what is typed into them.</td>
<td width="50%" valign="top"><a href="https://octavehonnorat-alt.github.io/awesome-motion/#menu"><img src="docs/media/menu.webp" width="100%" alt="Three of the menus, being used"></a><br><b><a href="https://octavehonnorat-alt.github.io/awesome-motion/#menu">Menus</a></b>, 26<br>Ways to choose from a few things.</td>
</tr>
</table>
<!-- /families -->

## What they have in common

- **They are still HTML.** A slider is an `<input type="range">`, a switch is a real button or checkbox, a headline can be read out, searched and copied.
- **They sleep.** An element that is off screen, or has nothing left to do, stops drawing.
- **They calm down.** Visitors who ask their system for less motion get less motion.
- **They fall back.** Without WebGL the solid ones become a plain, styled version of themselves.

Checked by scripts in Chrome and in WebKit on one Mac. Firefox, real phones and screen readers are not tested yet; [KNOWN_ISSUES.md](KNOWN_ISSUES.md) has the whole list.

## Licence

Free in any site, commercial work included. You may change and fork them. You may not sell the elements on their own or as a pack. See [LICENSE](LICENSE). This is a source-available licence, not an OSI open source one.

## Work on it

`npm install`, then `npm run dev`. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add an element, [ARCHITECTURE.md](ARCHITECTURE.md) explains the kit. Got an idea for an element, or found one that misbehaves? [Open an issue](https://github.com/octavehonnorat-alt/awesome-motion/issues).
