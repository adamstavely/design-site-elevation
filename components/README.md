# Components

The Components overview, Component status, the Loupe page, and one template for every component page.

**Do [Patterns](../patterns/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

All are Vue pages in the app:

| Page | Address | Board |
| --- | --- | --- |
| Components overview | `/components` | [Board](artboards/overview.png) |
| The component page template, with Text input as the example | `/components/text-input` | [Board](artboards/component-page.png) |
| Component status | `/components/status` | [Picture of the page](artboards/component-status.png), with sample components |
| Loupe | `/components/loupe` | [Board](artboards/loupe.png) |

**Where a board and the code differ, follow the code.** On Text input, the hint and the error sit under the box, where our real text input puts them.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the overview, Component status and Loupe pages, and adds the rest.

```bash
cp -R ../design-site-elevation/components/frontend .
```

**2. Connect them.** This adds Text input to the routes, menu and search, and replaces the old guide to component pages.

```bash
git apply --3way ../design-site-elevation/components/changes.patch
```

**3. Turn on "Get the files"** (optional). Set `COMPONENT_FIGMA_URL_TEMPLATE` and `COMPONENT_SOURCE_URL_TEMPLATE` on the server. `backend/.env.example` explains both.

**4. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**5. Look at it.** Then open the four addresses above:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

## Fix this too

**[Loupe doesn't fully work without a mouse.](LOUPE_KEYBOARD.md)** Component details and the layout list can't be
reached from a keyboard. This is a note, with no code yet.

## Add the next component page

Every component page has the same sections in the same order. You write one data file, and
the template draws the page. **[The guide](COMPONENT_TEMPLATE_GUIDE.md) says what goes in
each section**, and what fills itself in.

In short: copy `src/data/components/textInput.js`, change the words, draw the anatomy, then
add its address in the five places the guide lists.

## Component status

It has the same layout as [Pattern status](../patterns/README.md), and the
same five stages. It's read only. Statuses are changed in the library, not on this page.

A component's name is a link when it has a page. To add one, put it in `COMPONENT_PAGES` in
`useComponentPatternStatus.js`.

## Change the Loupe page

This is the page about Loupe. The tool itself, `components/LoupeTool.vue`, isn't changed here.

| To change | Edit |
| --- | --- |
| The words, parts, sizes and sources | `src/data/loupePage.js` |
| The pictures | `src/components/loupe-page/` |

If the tool changes, change the page too. `tests/loupePage.test.js` fails when the sizes,
the attributes or what's on from the start no longer match the tool.
