# Guidelines section

New layouts for 20 Guidelines pages, as finished Markdown, with the
chosen design board for each one.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with
[the style guide](../docs/STYLE_GUIDE.md) applied. The order matters: the style
guide edits Colors, Typography, Spacing and Shadows, and this replaces them.

**It includes the Markdown blocks** (job 3), with changes. If you haven't added
those yet, skip that job. If you have, this updates them.

## The pages

Addresses are on the documentation site (VitePress).

| Page | Address | Board | File in `frontend/docs/` |
| --- | --- | --- | --- |
| Overview | `/guidelines/` | [Board](artboards/guidelines-overview.png) | `index.md` |
| Voice and tone | `/guidelines/voice-and-tone` | [Board](artboards/voice-and-tone.png) | `voice-and-tone.md` |
| Colors | `/guidelines/colors` | [Board](artboards/colors.png) | `colors.md` |
| Typography | `/guidelines/typography` | [Board](artboards/typography.png) | `typography.md` |
| Spacing | `/guidelines/spacing` | [Board](artboards/spacing.png) | `spacing.md` |
| Shadows | `/guidelines/shadows` | [Board](artboards/shadows.png) | `shadows.md` |
| Accessibility | `/guidelines/accessibility` | [Board](artboards/accessibility.png) | `accessibility.md` |
| Terminal UI | `/guidelines/tui-guidance` | [Board](artboards/terminal-ui.png) | `tui-guidance.md` |
| Color contrast | `/guidelines/guidelines/color-contrast` | [Board](artboards/color-contrast.png) | `guidelines/color-contrast.md` |
| Content organization and navigation | `/guidelines/guidelines/content-organization-navigation` | [Board](artboards/content-organization-navigation.png) | `guidelines/content-organization-navigation.md` |
| CSS grid layout | `/guidelines/guidelines/css-grid-layout` | [Board](artboards/css-grid-layout.png) | `guidelines/css-grid-layout.md` |
| Flashing | `/guidelines/guidelines/flashing` | [Board](artboards/flashing.png) | `guidelines/flashing.md` |
| Focus | `/guidelines/guidelines/focus` | [Board](artboards/focus.png) | `guidelines/focus.md` |
| Iconography | `/guidelines/guidelines/iconography` | [Board](artboards/iconography.png) | `guidelines/iconography.md` |
| Information architecture | `/guidelines/guidelines/information-architecture` | [Board](artboards/information-architecture.png) | `guidelines/information-architecture.md` |
| Keyboard and gestures | `/guidelines/guidelines/keyboard-gestures` | [Board](artboards/keyboard-gestures.png) | `guidelines/keyboard-gestures.md` |
| Metadata and SEO | `/guidelines/guidelines/metadata-seo` | [Board](artboards/metadata-seo.png) | `guidelines/metadata-seo.md` |
| Multimedia and animation | `/guidelines/guidelines/multimedia-animation` | [Board](artboards/multimedia-animation.png) | `guidelines/multimedia-animation.md` |
| Text in graphics | `/guidelines/guidelines/text-graphics` | [Board](artboards/text-graphics.png) | `guidelines/text-graphics.md` |
| Time limits | `/guidelines/guidelines/time` | [Board](artboards/time-limits.png) | `guidelines/time.md` |

**Accessibility is moving** to Getting started → Foundations. Add it here first,
then follow [Move Accessibility](../getting-started/MOVE_ACCESSIBILITY.md).

**Where a board and the code differ, follow the code.** The boards show each
page's content across the full width. The code puts it in the page frame below,
so some side-by-side parts stack.

## The page frame

Every page with a `::: hero` gets the same frame, with the sizes measured from
the [Contrast](../artboards/png/ExContrast.png),
[Empty states](../artboards/png/ExEmpty.png) and
[Tabs](../artboards/png/ExTabs.png) layouts:

- Breadcrumbs above the hero, and a 760px column.
- "On this page" with a blue line at the current section, and Related in a gray
  box under it. Below 1280px there's no side nav, so Related becomes cards at
  the end.
- "Keep going", from the [Colors](../artboards/png/Main.png) layout, then "Was
  this page helpful?" and a link to edit the page.

What's different from those layouts, on purpose:

- **The menus.** The documentation site keeps its own top bar and side menu,
  which list its pages. The layouts draw the app's.
- **The hero's colors** come from `DocHero.vue`, not the boards.
- **Links inside a sentence are underlined,** so they don't rely on color alone.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files.** This replaces 17 pages, the docs README and four of the
site's own files (`config.js`, `Layout.vue`, `index.js`, `custom.css`), and adds
the rest. If you've changed any of those since `758416f`, look at `git diff`
afterwards and put your changes back:

```bash
cp -R ../design-site-elevation/guidelines/frontend .
```

**2. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run docs:build --prefix frontend
```

**3. Look at it**, at `http://localhost:5175/guidelines/`:

```bash
npm run docs:dev --prefix frontend
```

There are no new packages.

## Writing pages

Pages are Markdown only: no HTML layout, classes or styles. The new blocks
(annotated pictures, tabs, comparisons, keyboard steps, icon sets, terminals) are listed in
[`frontend/docs/README.md`](frontend/docs/README.md).

## Before you publish

- **Decide how people get here.** The app's own Guidelines menu still opens its
  old pages, and nothing publishes this documentation site yet.
- **Fix the top bar on tablets.** Between 768px and about 945px wide, the
  documentation site's own top bar is too wide, so pages scroll sideways. It did
  this before these pages, and we left it as it is.
- **Connect the feedback buttons.** Yes and No send an `md-feedback` event.
  Nothing records the answers yet.
- **Read the example messages** on Voice and tone, and the page descriptions on
  the overview. They're new.

## Accessibility

- An automated scan (axe, WCAG 2.2 AA) finds no problems in the pages, in light
  and dark, at desktop and phone widths and at 320px. It didn't cover the site's
  own top bar and menus.
- Color contrast shows some pairs that fail, on purpose. Their "Aa" samples are
  marked as pictures, so the scan skips them. The ratio and "Fail" under each one
  are text.
- Tabs and pickers work with the arrow keys, Home and End.
- It hasn't been tested with a screen reader yet.

## Verified

Applied with the steps above to a clean copy of `main` (`758416f`) with the
style guide: all 699 tests, the style, icon and component checks, and the docs
build pass.
