# Patterns section

New layouts for all 13 pattern guides, as finished code, with the chosen design
board for each one. One page, Data visualization, is removed. The code patterns
and the status page are in [their own folder](code-and-status/README.md), to add later.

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

All 13 are Markdown, on the documentation site (VitePress):

| Page | Address | Board | File in `frontend/docs/patterns/` |
| --- | --- | --- | --- |
| Layout patterns | `/guidelines/patterns/layout` | [Board](artboards/layout.png) | `layout.md` (new) |
| Navigation patterns | `/guidelines/patterns/navigation` | [Board](artboards/navigation.png) | `navigation.md` |
| Data display patterns | `/guidelines/patterns/data-display` | [Board](artboards/data-display.png) | `data-display.md` |
| Form patterns | `/guidelines/patterns/forms` | [Board](artboards/forms.png) | `forms.md` (new) |
| Feedback patterns | `/guidelines/patterns/feedback` | [Board](artboards/feedback.png) | `feedback.md` (new) |
| Notification patterns | `/guidelines/patterns/notifications` | [Board](artboards/notifications.png) | `notifications.md` (new) |
| Empty and loading states | `/guidelines/patterns/empty-loading-states` | [Board](artboards/empty-loading-states.png) | `empty-loading-states.md` |
| Error handling | `/guidelines/patterns/error-handling` | [Board](artboards/error-handling.png) | `error-handling.md` |
| Introducing new features | `/guidelines/patterns/new-features-experiences` | [Board](artboards/new-features-experiences.png) | `new-features-experiences.md` |
| Agent-oriented onboarding | `/guidelines/patterns/agent-oriented-onboarding` | [Board](artboards/agent-oriented-onboarding.png) | `agent-oriented-onboarding.md` |
| AI thinking states | `/guidelines/patterns/ai-thinking-states` | [Board](artboards/ai-thinking-states.png) | `ai-thinking-states.md` |
| AI timeouts and disengagement | `/guidelines/patterns/ai-disengagement-timeout-error` | [Board](artboards/ai-disengagement-timeout-error.png) | `ai-disengagement-timeout-error.md` |
| Multi-agent orchestration | `/guidelines/patterns/multi-agent-orchestration` | [Board](artboards/multi-agent-orchestration.png) | `multi-agent-orchestration.md` |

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

This replaces the pattern pages that already exist, the blocks' plugin and
styles, the docs README and one test. Everything else is new.

**2. Remove the old Data visualization page.** Its advice moves to a new page in the
[Data viz section](../data-viz/README.md), Choosing and designing charts, which step 1 added:

```bash
git rm frontend/docs/patterns/data-visualization.md frontend/public/docs/patterns/data-visualization.md
```

**3. Connect them:**

```bash
git apply --3way ../design-site-elevation/patterns/wiring.patch
```

This adds eight icons, puts the pages in the side menu, and sends the app's old
Data visualization address to `/data-viz/charts`, the new page in the Data viz section.

**Already added the first six pages?** Do steps 1 and 2, then use this instead:

```bash
git apply --3way ../design-site-elevation/patterns/wiring-update.patch
```

**Already added all the pattern pages, before the charts page?** Do step 1, then use this instead:

```bash
git apply --3way ../design-site-elevation/patterns/charts-page.patch
```

**Already added the overview pages?** Copy these two again. They link to the
new charts page, and no longer link to the removed one:

```bash
cp ../design-site-elevation/overview-pages/frontend/src/views/{DataViz,Patterns}.vue frontend/src/views/
```

**Haven't added them?** This puts a card for the charts page in the Data viz section:

```bash
git apply --3way ../design-site-elevation/patterns/charts-card.patch
```

**4. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**5. Look at them,** starting at `http://localhost:5175/guidelines/patterns/layout`:

```bash
npm run docs:dev --prefix frontend
```

There are no new packages.

**Then do [Make it work for everyone](../make-it-work-for-everyone/README.md).** It gives every page the same accessibility section.

## Where Data display stops and Data viz starts

They don't repeat each other. Keep it that way:

| Page | What it covers |
| --- | --- |
| Data display patterns | Records: tables, lists and cards |
| The Data viz section | Choosing and designing charts, dashboards, and the chart, map, timeline and table tools |

Data display has a short section, "Showing a trend, not records?", that points to the Data viz section.

The advice from the page that was removed is now in the Data viz section, at `/data-viz/charts`: how to
choose a chart, make it clear and honest, and make it work for everyone.

## What's new for writers

Listed with the other blocks in [`frontend/docs/README.md`](frontend/docs/README.md):

- `beside`: a picture next to when to use it, and when not to
- `points`: short points in a box
- `story` steps can show a time, like `10s`, in place of a number
- `cards` can take `checks`, `fit` and `wide`
- `swaps words` can have a Why column
- `flow` steps with no icons are numbered pins on the grid, and `*Title*` marks one
- `story when` is for times that are words, like "They leave"
- `cards heads` can have a picture under the title
- `<MessageExample />` draws a toast, a dialog or an alert, and describes itself

## Before you publish

- **Decide what happens to the app's own pages.** The app still has older versions of
  these at `/patterns/layout`, `/patterns/forms` and so on, and its menu still opens them.
- **Some numbers are rules of thumb, with no source.** They are "about seven" pages or
  questions, "at least five seconds" for a toast, and "three or more levels" for
  breadcrumbs. The times on AI timeouts and AI thinking states
  are suggestions too, unless they have a number beside them. Anything with a source has a number that links to it.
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
