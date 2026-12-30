# Overview pages

The overview page for nine sections, as finished Vue code, with the approved
design board for each one. They all follow
[one layout](../docs/OVERVIEW_PAGES.md), so people learn it once.

## Do these first

1. `cautious-lamp` `main` at `758416f` or later, with
   [the style guide](../docs/STYLE_GUIDE.md) applied.
2. [The Getting started section](../getting-started/README.md). These pages use
   its hero and grid panel.

## The pages

| Page | Address | Board | File in `frontend/src/views/` |
| --- | --- | --- | --- |
| Human-centered design | `/hcd` | [Board](artboards/human-centered-design.png) | `HcdHub.vue` |
| Components | `/components` | [Board](artboards/components.png) | `Components.vue` |
| Design tokens | `/tokens` | [Board](artboards/design-tokens.png) | `Tokens.vue` |
| Patterns | `/patterns` | [Board](artboards/patterns.png) | `Patterns.vue` |
| Design assets | `/design-assets` | [Board](artboards/design-assets.png) | `DesignAssets.vue` |
| Review | `/review` | [Board](artboards/review.png) | `Review.vue` |
| Data visualization | `/data-viz` | [Board](artboards/data-visualization.png) | `DataViz.vue` |
| Tools | `/tools` | [Board](artboards/tools.png) | `Tools.vue` |
| Artificial intelligence | `/ai` | [Board](artboards/artificial-intelligence.png) | `AI.vue` |

Data visualization also lists a new page, Choosing and designing charts. The page is included here. Its menu
link and search entry come with [the pattern pages](../patterns/README.md).

Guidelines has [its own](../guidelines/README.md), in Markdown. Getting started
keeps its own design.

**Where a board and the code differ, follow the code.** The boards draw
simplified controls and a few icons the app doesn't have. The code uses the
app's own. The boards also say "Every page, A to Z". That heading is now "In this
section".

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files.** This replaces nine pages and one test, and adds the rest:

```bash
cp -R ../design-site-elevation/overview-pages/frontend .
```

**2. Add the new files to the style check's list:**

```bash
git apply --3way ../design-site-elevation/overview-pages/wiring.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Look at it**, then open `/components`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

There are no new packages, routes or menu changes.

## What's in the code

| File | What it is |
| --- | --- |
| `components/overview/OverviewPage.vue` | The whole layout. A page gives it words, pages and a picture. |
| `components/overview/OverviewParts.vue` | The numbered list beside the picture. |
| `components/overview/OverviewIndex.vue` | The A to Z. It sorts itself. |
| `components/overview/OverviewCard.vue` | A page as a card, for sections with six pages or fewer. |
| `components/overview/PictureWindow.vue`, `PictureMark.vue` | The window a picture is drawn in, and its numbers. |
| `components/overview/pictures/` | One picture for each section. |
| `data/sections.js` | Every section's name, address and sentence, for the "Beyond these pages" cards. |

**To add a page to a section,** add it to `pages` in that section's view. If it
belongs in the picture's list, add its title to `parts` too. A title in `parts`
that isn't in `pages` stops the page from rendering, so a typo can't go unnoticed.

## What stays the same

- **Patterns** still loads the live patterns library, with each pattern's
  status, and its message when that can't load.
- **Review** still opens the Request review dialog.
- **Tools** still checks that each Toolcraft tool is built before linking to it,
  and keeps the license credit.
- **Reference documents** still open inside Tools and Data visualization.

## What's gone from these pages

- **Links to the pages [being removed](../removals/README.md).** The pages
  themselves still work until you do that job. When you do, skip its changes to
  `Components.vue`, `HcdHub.vue` and `Tokens.vue`.
- **Each code pattern's difficulty label** on Patterns, "Asset collections" on
  Design assets, and the note about the Eero assistant's feature flag on
  Artificial intelligence.

## Accessibility

- The pictures are images: a screen reader hears one description, and the
  keyboard skips them. The numbered list has every link.
- An automated scan (axe, WCAG 2.2 AA) finds no problems on any of the nine, in
  light and dark at desktop width, in dark on a phone, and at 320px wide.
- Every control can be reached by keyboard and shows a focus ring.
- It hasn't been tested with a screen reader yet.

## Verified

Applied with the steps above to a clean copy of `main` (`758416f`) with the
style guide, Getting started and Guidelines: all 729 tests, the style, icon and
component checks, and both builds pass.
