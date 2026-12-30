# Components: the page template, Component status and Loupe

Three parts of the Components section, as finished code, with the chosen design boards.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with everything up to
[The dashboard guides](../dashboard-guides/README.md) applied, in the order the
[main README](../README.md) lists.

**If you copy one of those folders again later, do these steps again.**

## The pages

All three are Vue pages in the app:

| Page | Address | Board |
| --- | --- | --- |
| The component page template, with Text input as the example | `/components/text-input` | [Board](artboards/component-page.png) |
| Component status | `/components/status` | [Picture of the page](artboards/component-status.png), with sample components |
| Loupe | `/components/loupe` | [Board](artboards/loupe.png) |

**Where a board and the code differ, follow the code.** Differences you'll see:

- On Text input, the hint and the error sit under the box, where our real text input puts them.
- "Get the files" only shows when the server has the Figma and GitHub addresses (step 4).
- Status, version and "What's changed" come from the library and the changelog, so they show what's saved there.
- On Loupe, the GitHub and Figma icons are the ones the tool uses.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/components/frontend .
```

```bash
cp ../design-site-elevation/components/COMPONENT_TEMPLATE_GUIDE.md .
```

This replaces the Component status and Loupe pages, one test, and the old guide to
component pages. Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/components/wiring.patch
```

This adds Text input to the routes, menu, search and overview, and makes small changes
to components the pattern pages share. It also lets the stages on Pattern status fit a
320-pixel screen.

**3. Change the overview pages' heading.** The list of pages is now called "In this
section" on every overview, instead of "Every page, A to Z". Copy these again, even if
you've done the overview pages already:

```bash
cp ../design-site-elevation/overview-pages/frontend/src/components/overview/Overview{Page,Card}.vue frontend/src/components/overview/
```

```bash
cp ../design-site-elevation/guidelines/frontend/docs/index.md frontend/docs/index.md
```

Review keeps "Where to go", and Tools keeps "Creative tools, A to Z".

**4. Turn on "Get the files"** (optional). Set `COMPONENT_FIGMA_URL_TEMPLATE` and
`COMPONENT_SOURCE_URL_TEMPLATE` on the server. `backend/.env.example` explains both.

**5. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**6. Look at it**, then open the three addresses above:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

There are no new packages.

## Add the next component page

Every component page has the same sections in the same order. You write one data file, and
the template draws the page. **[The guide](COMPONENT_TEMPLATE_GUIDE.md) says what goes in
each section**, and what fills itself in.

In short: copy `src/data/components/textInput.js`, change the words, draw the anatomy, then
add its address in the five places the guide lists.

## Component status

It has the same layout as [Pattern status](../patterns/code-and-status/README.md), and the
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

**The tool still needs a fix:** [two parts of it don't work without a mouse](LOUPE_KEYBOARD.md).
