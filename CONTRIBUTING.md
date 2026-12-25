# Contributing

## Add an element

1. Create `packages/elements/src/<kind>/<id>.ts` with one `export default element({ … })`. Copy a neighbour of the same kind to start.
2. `node tools/registry.mjs` adds it to the library. `npm run dev` shows it.
3. `node tools/look.mjs ids=<id>` makes a contact sheet: at rest, under the pointer, after a click. Look at it before anything else.
4. `npm run typecheck` and, with the dev server on port 5201, `npm run check`.

## What we accept

- **It is its own thing.** Two elements must differ in at least two of these: technique, interaction, composition. Another colour or text is a preset.
- **It starts from real HTML** and still works as that HTML: focus, keyboard, name, form value.
- **It can leave.** `dispose()` puts back the original markup. The check mounts it ten times and compares.
- **It rests.** Nothing runs when nothing moves or when it is off screen.
- **It is yours.** No code copied from other libraries. Ideas may be revisited; say where you found them.
- **No claim of novelty without a search** and links to what you found.

By contributing you agree that your work is released under the [LICENSE](LICENSE) of this project.
