# Patterns section

New layouts for the six core pattern pages, as finished code, with the chosen
design board for each one. The other pattern pages will be added here later.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with these applied in
this order:

1. [The style guide](../docs/STYLE_GUIDE.md)
2. [The Getting started section](../getting-started/README.md)
3. [The Guidelines section](../guidelines/README.md)
4. [The AI section](../ai/README.md)
5. [The HCD section](../hcd/README.md). These pages use its blocks, and add to them

[The page not found page](../not-found/README.md) and
[the overview pages](../overview-pages/README.md) can go in before or after.

**If you copy one of those numbered folders again later, do these steps again.**
It would put back older shared files.

## The pages

All six are Markdown, on the documentation site (VitePress):

| Page | Address | Board | File in `frontend/docs/patterns/` |
| --- | --- | --- | --- |
| Layout patterns | `/guidelines/patterns/layout` | [Board](artboards/layout.png) | `layout.md` (new) |
| Navigation patterns | `/guidelines/patterns/navigation` | [Board](artboards/navigation.png) | `navigation.md` |
| Data display patterns | `/guidelines/patterns/data-display` | [Board](artboards/data-display.png) | `data-display.md` |
| Form patterns | `/guidelines/patterns/forms` | [Board](artboards/forms.png) | `forms.md` (new) |
| Feedback patterns | `/guidelines/patterns/feedback` | [Board](artboards/feedback.png) | `feedback.md` (new) |
| Notification patterns | `/guidelines/patterns/notifications` | [Board](artboards/notifications.png) | `notifications.md` (new) |

**Where a board and the code differ, follow the code.** It uses the site's own
components and the [page frame](../guidelines/README.md#the-page-frame) from the
Guidelines section.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/patterns/frontend .
```

This replaces the Navigation and Data display pages, the blocks' plugin and
styles, the docs README and one test. Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/patterns/wiring.patch
```

This adds five icons, and puts the pages in the side menu.

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at them,** starting at `http://localhost:5175/guidelines/patterns/layout`:

```bash
npm run docs:dev --prefix frontend
```

There are no new packages.

## Where Data display stops and Data viz starts

They don't repeat each other. Keep it that way:

| Page | What it covers |
| --- | --- |
| Data display patterns | Records: tables, lists and cards |
| Data visualization, in Patterns | Choosing a chart |
| The Data viz section | Dashboards, and the chart, map, timeline and table tools |

Data display has a short section, "Showing a trend, not records?", that points to the other two.

## What's new for writers

Listed with the other blocks in [`frontend/docs/README.md`](frontend/docs/README.md):

- `beside`: a picture next to when to use it, and when not to
- `points`: short points in a box
- `story` steps can show a time, like `10s`, in place of a number
- `cards` can take `checks`, `fit` and `wide`
- `<MessageExample />` draws a toast, a dialog or an alert, and describes itself

## Before you publish

- **Decide what happens to the app's own pages.** The app still has older versions of
  these at `/patterns/layout`, `/patterns/forms` and so on, and its menu still opens them.
- **Some numbers are rules of thumb, with no source.** They are "about seven" pages or
  questions, "at least five seconds" for a toast, and "three or more levels" for
  breadcrumbs. Anything with a source has a number that links to it.
- **Read the examples.** The permits, fees and businesses in the pictures are made up.

## Accessibility

- An automated scan (axe, WCAG 2.2 AA) finds no problems on any of these pages, in
  light and dark, at desktop and phone widths and at 320px. It also looked inside the
  pictures. It didn't cover the site's own top bar and menus.
- The example screens are pictures. Each has a text description, and nothing in
  them can be pressed or reached with the keyboard.
- The question tree on Notification patterns is hidden where it doesn't fit. The list
  under it gives the same answers.
- It hasn't been tested with a screen reader yet.

## Verified

With the sections above in place, the frontend tests, the style, icon and
component checks, and the app and docs builds all pass.

The steps were also tried on a clean copy of `main` (`758416f`) with every section
in, and nothing new failed. Four unrelated tests fail in that copy with or without
this section, in `phoneShell`, `sessionReplay` and `workspaceDetailLateResponses`.
On a copy without the 404 and overview pages, the files went in cleanly, and the
blocks' tests, the style and icon checks and the docs build passed.
