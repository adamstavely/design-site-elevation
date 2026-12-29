# New layout for the generators

How to take the chart builder, map maker, timeline generator, table generator and
gradient generator from today's page to the new full-window layout.

This is a guide with design boards, not finished code. The tools already work,
so this moves their existing controls into a new layout. Keep the data, chart,
map and export code as it is.

| Today | New layout |
| --- | --- |
| [<img src="before/chart-builder.png" width="300" alt="Today: one long page. Settings run down the left, and the accessibility score and export buttons are at the bottom.">](before/chart-builder.png) | [<img src="boards/png/chart-builder.png" width="620" alt="New layout: data on the left, preview in the middle, settings on the right, and what is left to do along the bottom.">](boards/png/chart-builder.png) |

## Why

| Today | New layout |
| --- | --- |
| Settings, checks and export run down one long page | Everything fits in the window, beside the preview |
| You can export without the required information | Export waits until it's filled in |
| Accessibility problems are easy to miss | Each one is fixed or skipped before export |

## Before you start

- Work from `main` at `758416f` or later, with [the style guide](../../docs/STYLE_GUIDE.md) applied.
- Apply [the chart colors fix](../README.md#fix-the-default-chart-colors), so new charts don't start with an accessibility issue.
- Do the shared parts below first, then one tool at a time.
- Each tool switches over on its own, so the others keep working as they are.

| Order | Pull request | Guide |
| --- | --- | --- |
| 1 | Shared parts | [Below](#shared-parts) |
| 2 | Table generator. No type picker, so it's the simplest. | [table-generator.md](table-generator.md) |
| 3 | Timeline generator | [timeline-generator.md](timeline-generator.md) |
| 4 | Map maker. Gains a title and a summary. | [map-maker.md](map-maker.md) |
| 5 | Chart builder. The most settings and checks. | [chart-builder.md](chart-builder.md) |
| Any time after 1 | Gradient generator. No required text, and one check. | [gradient-generator.md](gradient-generator.md) |

## The boards

Select a picture to see it full size. To try the collapsible sections, open the
files in [`boards/html/`](boards/html) in a browser. Only the sections work there.

| | |
| --- | --- |
| [<img src="boards/png/chart-builder.png" width="440" alt="Chart builder board">](boards/png/chart-builder.png)<br>Chart builder | [<img src="boards/png/map-maker.png" width="440" alt="Map maker board">](boards/png/map-maker.png)<br>Map maker |
| [<img src="boards/png/timeline-generator.png" width="440" alt="Timeline generator board">](boards/png/timeline-generator.png)<br>Timeline generator | [<img src="boards/png/table-generator.png" width="440" alt="Table generator board">](boards/png/table-generator.png)<br>Table generator |
| [<img src="boards/png/chart-builder-done.png" width="440" alt="Chart builder board with every section done">](boards/png/chart-builder-done.png)<br>Everything done | [<img src="boards/png/export-review-to-do.png" width="440" alt="Export review board with three things left">](boards/png/export-review-to-do.png)<br>Export review, 3 things left |
| [<img src="boards/png/export-review-ready.png" width="440" alt="Export review board with one issue skipped">](boards/png/export-review-ready.png)<br>Export review, ready | [<img src="boards/png/gradient-generator.png" width="440" alt="Gradient generator board">](boards/png/gradient-generator.png)<br>Gradient generator. Its two review boards are in [its guide](gradient-generator.md#the-review). |

## Shared parts

Five parts, used by all five tools. The gradient generator skips a few pieces: [see which](gradient-generator.md#whats-different-from-the-data-tools). The names are suggestions.

### 1. Let a page fill the window

Add a route setting, `fullWindow`, that hides the site's navigation. In
`frontend/src/App.vue`, add this under `const bare = …`:

```js
// Tools that fill the window: no site navigation, but still dialogs, messages and the session warning
const fullWindow = computed(() => !!route.meta.fullWindow);
```

Then change these lines in its template:

| Find | Change to |
| --- | --- |
| `<a v-if="!bare" href="#navigation"` | `<a v-if="!bare && !fullWindow" href="#navigation"` |
| `<div v-else class="min-h-screen bg-surface flex flex-col">` | `<div v-else class="bg-surface flex flex-col" :class="fullWindow ? 'h-dvh' : 'min-h-screen'">` |
| `<Sidebar />` | `<Sidebar v-if="!fullWindow" />` |
| `<TopNav />` | `<TopNav v-if="!fullWindow" />` |
| `<PhoneNav />` | `<PhoneNav v-if="!fullWindow" />` |
| `<InfoBanner />` | `<InfoBanner v-if="!fullWindow" />` |
| `v-if="aiAssistantEnabled"` | `v-if="aiAssistantEnabled && !fullWindow"` |
| `v-if="loupeToolEnabled"` | `v-if="loupeToolEnabled && !fullWindow"` |

Leave `Toast`, `ConfirmHost` and `SessionExpiryWarning` alone. The tools need them.

Each tool turns it on with one line on its route in `frontend/src/main.js`, when that tool is ready:

```js
{
  path: '/tools/table-generator',
  component: () => import('./views/TableGenerator.vue'),
  meta: { fullWindow: true },
},
```

**Don't use the existing `meta.bare` for this.** It also removes messages, dialogs
and the session warning, and it takes the page out of site search.

### 2. `ToolLayout`: the frame

Replaces `PageShell`, `PageHero` and `PageSection` on these five pages.

| Part | What it is |
| --- | --- |
| Header | 56px high. **All tools** (a link to `/tools`), the tool's name as the page's `h1`, **Load sample data**, then the export button. |
| Left panel | 376px (`23.5rem`). What goes in: data, events or columns and rows. |
| Middle | The rest of the width, on `bg-surface-sunken`. The type picker, then the preview in a card. |
| Right panel | 312px (`19.5rem`). The words and the look. |
| Bottom bar | What's left to do before export. Always visible. |

The left panel, the middle and the right panel each scroll on their own. The page itself doesn't.

**All tools:** the map maker, timeline generator and table generator aren't on the
Tools page today, only on Data viz. Add them to the `tools` list in
`frontend/src/views/Tools.vue`, so people can find their way back. Their titles, text
and illustrations are already in `DataViz.vue`.

### 3. `ToolSection`: a collapsible section

<img src="boards/png/sections-close-up.png" width="312" alt="Two open sections with warnings that say what they need, and a closed one with a check mark">

| State | Icon | Second line |
| --- | --- | --- |
| Needs something | `circle-alert`, `text-warning` | What's missing: "Summary and key insight needed" |
| Done | `circle-check`, `text-success` | What it holds: "3 series, 4 points" |
| Done, with a skipped issue | `circle-check`, `text-success` | "Color is the only cue. Skipped" |

- **Open at first:** the first section on the left, and any section that needs something. Each tool's guide lists the rest.
- **After that, people are in charge.** Don't close a section when it becomes done: someone may still be typing in it.
- Any number can be open at once.
- The whole row is one button inside an `h2`, with `aria-expanded` and `aria-controls`.
- Add hidden text to the title, ", needs attention" or ", done", so the state isn't only an icon and a color.
- Hide closed content with `v-show`, not `v-if`, so nothing typed is lost.

### 4. `ToolChecks`: the bottom bar

The label **Before you export**, a pill ("3 to do" or "Ready"), then one item for each thing left.

- Selecting an item opens its section and moves focus to the field.
- Required items say **Required**. Accessibility issues say **Fix or skip**.
- The last item sums up what passes: "Contrast and zoom pass".
- Announce the count with `UiAnnounce` when it changes.

### 5. `ToolReview`: the export review

![The export review with three things left](boards/png/export-review-to-do.png)

Every export goes through this, so there is no way around it. The header button
says **Review and export** while something is left, and **Export** when nothing is.
Both open the review.

| Part | How it works |
| --- | --- |
| Dialog | `UiDialog`, size `lg` (880px, a little narrower than the board) |
| Required | The empty required fields, editable right here. They use the same data as the Describe section. |
| Accessibility check | One card for each issue, with a fix button if there's a one-step fix, and **Skip** |
| Skip | One click. No reason, no second question. The card then says **Skipped**, with **Undo**. |
| File type | A `UiSelect` with the tool's existing export formats |
| Export | Off until every required field is filled in and every issue is fixed or skipped. The line above it says how many are left. |
| Messages | Show export errors inside the review. A message on the page behind it can't be reached. |

Keep the live preview on the page while the review is open. The image exports and
the accessibility scan both read from it. In the review, show a picture of it, not a second live copy.

## The rules for checks

The tools already work out their checks. This is what each result means now:

| Result today | What it does now |
| --- | --- |
| A required field is empty, or there's no data | Must be filled in. Can't be skipped. |
| `fail` | Fix or skip |
| `warn` | Advice. Show it in the review, but don't count it or hold up export. |
| `ok` | Passes |
| `unchecked` | Not known yet. **Never show it as passing.** |

**Keyboard and screen reader** stay `unchecked` until the axe scan runs, and today
people have to start it themselves. In the new layout:

- Run the scan when the review opens. Keep Export off until it finishes.
- Each violation becomes an issue to fix or skip.
- If the scan can't run, say so and treat it as one issue that can be skipped, so nobody gets stuck.
- Clear the result when the data or settings change.
- The boards show these as passing in the bottom bar. Do that only after a scan.

**Skips** last while the page is open. If an issue is fixed and later comes back, ask again.

**The percentage score goes away.** The count of things left replaces it.

## Small screens

The boards only show a desktop window. Below 1024px, use one column: header,
type picker, preview, left sections, right sections. Let the page scroll, and keep
the bottom bar fixed with just the count and the export button.

This also covers people who zoom in to 400% on a desktop.

## Check each tool

- [ ] Every control in the tool's "Where everything goes" table is there and works
- [ ] Nothing can be exported or copied without the review
- [ ] An empty required field keeps Export off, and can't be skipped
- [ ] Skip takes one click, and Undo brings the issue back
- [ ] Checks that haven't run never show as passing
- [ ] Every section, bottom bar item and dialog works with the keyboard
- [ ] Closing the review puts focus back on the button that opened it
- [ ] It works at 1440, 1024 and 375 pixels wide, and at 400% zoom
- [ ] The tool still shows up in site search
- [ ] Light and dark mode both look right (the boards only show light)

Then run the usual checks from the root of `cautious-lamp`:

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

## What's been tested

The `App.vue` change and the `fullWindow` setting were tried on a copy of `main`
with the style guide applied. The page fills the window, messages still appear, the tool still comes
up in search, other pages keep their navigation, and the style check, component
check and build pass. Everything else here is design guidance and hasn't been built.
