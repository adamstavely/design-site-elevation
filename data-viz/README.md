# Data viz section

Everything needed to improve the data viz section of the app: four guidance
pages, 66 illustrations and the small edits that connect them. It doesn't
depend on the other work in this repo, so it can go in before or after the
style guide.

## Do you need this?

**Everyone needs [the chart colors fix](#fix-the-default-chart-colors).** It's new, and isn't in `main` yet.

For the guidance pages, check whether your copy of `cautious-lamp` already has the tradeoffs page:

```bash
ls frontend/public/docs/data-viz/dashboard-tradeoffs.md
```

If the file is there, the pages are already in, and you can skip [Steps](#steps). They were merged to `cautious-lamp`
`main` in commit `758416f`, and these are the same files.

## What it adds

| Page | Address | What changes |
| --- | --- | --- |
| Data visualization | `/data-viz` | Cards for all four guidance pages |
| Types of dashboards | `/data-viz/types-of-dashboards` | A picture of each type |
| Dashboard patterns | `/data-viz/dashboard-patterns` | An icon for each of the 44 patterns, a figure for each group, two cheatsheets |
| Dashboard design process | `/data-viz/dashboard-design` | Guidelines and seven stages, replacing a page that repeated Types |
| Dashboard design tradeoffs | `/data-viz/dashboard-tradeoffs` | New |

A fifth guidance page, Choosing and designing charts, comes with [the pattern pages](../patterns/README.md).

See them in [`screenshots/`](screenshots). The pictures show the pages with
the style guide applied too.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files.** This replaces three guidance pages and `DataViz.vue`, and adds the rest:

```bash
cp -R ../design-site-elevation/data-viz/frontend .
```

**2. Connect them.** This makes small edits to four shared files:

```bash
git apply --3way ../design-site-elevation/data-viz/wiring.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Look at it**, then open `/data-viz`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

There are no new packages.

## Fix the default chart colors

Two of the chart builder's six default colors are too faint on white. They fail the tool's own
contrast check, so a new chart starts with an accessibility issue. This patch darkens them and adds a test.

| Color | Before | After | On white | On dark |
| --- | --- | --- | --- | --- |
| 4, amber | `#f59e0b` | `#d97706` | 2.15:1 → 3.19:1 | 5.34:1 |
| 5, green | `#10b981` | `#059669` | 2.54:1 → 3.77:1 | 4.52:1 |

Charts need at least 3:1. The other four colors already pass in light and dark mode, and don't change.

Run this from the root of `cautious-lamp`. It works before or after the style guide:

```bash
git apply ../design-site-elevation/data-viz/chart-colors.patch
```

```bash
(cd frontend && npx vitest run tests/chartBuilderFunctional.test.js)
```

If the patch doesn't apply, change the two values in `colorSchemes.default`, in
`frontend/src/views/ChartBuilder.vue`.

Only the **Default** scheme changes. The single-color schemes (indigo, blue, green, red, purple
and orange) run to very pale shades, so they still show a contrast issue.

## New layout for the generators

[`generator-layout/`](generator-layout/README.md) has the design boards and a step-by-step guide for moving the
chart builder, map maker, timeline generator and table generator to a full-window layout.
It's a separate piece of work, not part of the steps above.

## Tables for the dashboard patterns page

[`dashboard-patterns/`](dashboard-patterns/README.md) has a screenshot of each section and a step-by-step guide
for replacing the page's long paragraphs with short tables. It's a separate piece of work: do it once the
guidance pages and the style guide are in.

## What's in here

| Path | What it is |
| --- | --- |
| `frontend/public/docs/data-viz/` | The four guidance pages, in Markdown |
| `frontend/public/svgs/data-viz/` | 64 figures and icons. They follow light and dark mode. |
| `frontend/src/assets/illustrations/spot/foundations/` | The section's five spot illustrations. Two are new; three are included so the set is complete. |
| `frontend/src/views/DataViz.vue` | The section's landing page |
| `frontend/scripts/build-dashboard-illustrations.mjs` | Draws every figure. Change a picture here, then run `node scripts/build-dashboard-illustrations.mjs` in `frontend/`. |
| `wiring.patch` | The edits below |
| `chart-colors.patch` | [The chart colors fix](#fix-the-default-chart-colors) |
| [`generator-layout/`](generator-layout) | [The new layout](#new-layout-for-the-generators) for four data tools |
| [`dashboard-patterns/`](dashboard-patterns) | [Tables](#tables-for-the-dashboard-patterns-page) for the eight sections of the dashboard patterns page |

If the patch doesn't apply, make its edits by hand:

| File | Edit |
| --- | --- |
| `src/components/MarkdownViewer.vue` | The hero and file path for the process and tradeoffs pages, and the `dv-` figure styles |
| `src/components/Breadcrumbs.vue` | Two page names |
| `src/router/searchIndex.js` | Four search entries |
| `tests/announcementsTools.test.js` | The process page's new title |

## Credit

The guidance is adapted from
[Dashboard Design Patterns](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io)
by Bach et al. Each page credits it; keep that when you edit them.
