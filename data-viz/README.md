# Data visualization

The Data viz overview, and the five guides to charts and dashboards. All are in the app.

The chart, map, timeline and table tools are in [Tools](../tools/README.md).

**Do [Components](../components/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

| Page | Address | Board |
| --- | --- | --- |
| Data viz overview | `/data-viz` | [Board](artboards/overview.png) |
| Choosing and designing charts | `/data-viz/charts` | No board. It follows the other guides |
| Types of dashboards | `/data-viz/types-of-dashboards` | [Board](artboards/types-of-dashboards.png) |
| Dashboard patterns | `/data-viz/dashboard-patterns` | [Board](artboards/dashboard-patterns.png) |
| Dashboard design process | `/data-viz/dashboard-design` | [Board](artboards/dashboard-design-process.png) |
| Dashboard design tradeoffs | `/data-viz/dashboard-tradeoffs` | [Board](artboards/dashboard-design-tradeoffs.png) |

**Where a board and the code differ, follow the code.** Differences you'll see:

- Charts use the design system's chart blue, which is a little brighter.
- The plan has real fields. People can type over it, then copy it. Nothing is saved.
- The board shows one type's anatomy. The code has all six.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the overview and the four dashboard guides, and adds the charts guide.

```bash
cp -R ../design-site-elevation/data-viz/frontend .
```

**2. Connect them.** This adds the charts guide to the menu and search, and teaches `MarkdownViewer.vue` to draw the guides' pictures. It also removes the old Data visualization pattern page, and sends its address to the charts guide.

```bash
git apply --3way ../design-site-elevation/data-viz/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** Then open `/data-viz`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

## The cheatsheets

"Take it with you" on Dashboard patterns has two sheets to download:

| Sheet | File in `public/svgs/data-viz/figures` | Prints on |
| --- | --- | --- |
| [Wide](frontend/public/svgs/data-viz/figures/cheatsheet-compact.svg) | `cheatsheet-compact.svg` | One landscape page |
| [Tall](frontend/public/svgs/data-viz/figures/cheatsheet-vertical.svg) | `cheatsheet-vertical.svg` | One portrait page |

**Don't edit the SVGs.** Their groups, questions and names come from
`src/data/dashboardPatterns.js`, the same list the page uses. After you change it, draw them again:

```bash
node frontend/scripts/build-dashboard-illustrations.mjs
```

`tests/cheatsheets.test.js` fails if a sheet and the page don't match.

## How to change a guide

The guides are Markdown, in `frontend/public/docs/data-viz`. They now use more of the
guidelines site's blocks, written the same way:

| Block | What it's for |
| --- | --- |
| `::: key-points` | The box under the hero |
| `::: do` then `::: dont` | A pair, each with a picture and a line of text |
| `::: rows` | `- Title \| text \| [Link](/page)` |
| `::: cards 2 checks` | `### Title` sections of things to do |
| `::: checklist` | `- [ ] Thing to check` |
| `[^name]` | The number of a source. List the sources at the end, in the order they appear |

The bigger parts are components in `src/components/data-viz`, written on a line of
their own, like `<PatternQuestions />`. Their words are in `src/data`:

| File | Has |
| --- | --- |
| `dashboardTypes.js` | The six types, and what each is made of |
| `dashboardPatterns.js` | The 44 patterns, by question. Two guides use it |
| `dashboardProcess.js` | The plan, and the six choices |
| `dashboardTradeoffs.js` | The three situations, and what to give up |

The hero, reading time and next page are in `foundationHeroCards` in
`MarkdownViewer.vue`.

Links to a pattern group still work, like `/data-viz/dashboard-patterns#structure`. They
open that question. Links to a type work too, like `/data-viz/types-of-dashboards#magazine`.

## Credit

The guidance is adapted from
[Dashboard Design Patterns](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io)
by Bach et al. Each page credits it. Keep that when you edit them.
