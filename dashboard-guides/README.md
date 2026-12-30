# The dashboard guides

New layouts for the four dashboard guides, as finished code, with the chosen
design boards.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with everything up to
[The code patterns and Pattern status](../patterns/code-and-status/README.md) applied, in the
order the [main README](../README.md) lists.

This replaces the text of the Data viz guides. **If you copy an earlier folder
again later, do these steps again.**

## The pages

| Page | Address | Board |
| --- | --- | --- |
| Types of dashboards | `/data-viz/types-of-dashboards` | [Board](artboards/types-of-dashboards.png) |
| Dashboard patterns | `/data-viz/dashboard-patterns` | [Board](artboards/dashboard-patterns.png) |
| Dashboard design process | `/data-viz/dashboard-design` | [Board](artboards/dashboard-design-process.png) |
| Dashboard design tradeoffs | `/data-viz/dashboard-tradeoffs` | [Board](artboards/dashboard-design-tradeoffs.png) |

**Where a board and the code differ, follow the code.** Differences you'll see:

- Charts use the design system's chart blue, which is a little brighter.
- The plan has real fields. People can type over it, then copy it. Nothing is saved. Hints go under each field, like our other forms.
- Sources and the links to the next page look the way they do on our other pages. The app has no "Was this page helpful?" yet.
- The board shows one type's anatomy. The code has all six.

**Choosing and designing charts** changes a little too. Its sources have numbers in the
text, and it links to the next guide.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/dashboard-guides/frontend .
```

This replaces the five Data viz guides, the drawing of a dashboard and one test.
Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/dashboard-guides/wiring.patch
```

This teaches `MarkdownViewer.vue` the new blocks, puts plainer words on the tradeoffs
diagram, and makes small additions to shared components.

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

There are no new packages.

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
