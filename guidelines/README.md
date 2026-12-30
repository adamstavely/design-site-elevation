# Guidelines

26 pages of the Guidelines section, in Markdown, on the guidance site.

**Do [Getting started](../getting-started/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

| Page | Address | Board | File in `frontend/docs/` |
| --- | --- | --- | --- |
| Overview | `/guidelines/` | [Board](artboards/guidelines-overview.png) | `index.md` |
| Voice and tone | `/guidelines/voice-and-tone` | [Board](artboards/voice-and-tone.png) | `voice-and-tone.md` |
| Colors | `/guidelines/colors` | [Board](artboards/colors.png) | `colors.md` |
| Typography | `/guidelines/typography` | [Board](artboards/typography.png) | `typography.md` |
| Spacing | `/guidelines/spacing` | [Board](artboards/spacing.png) | `spacing.md` |
| Privacy and sensitive data | `/guidelines/guidelines/privacy` | [Board](artboards/privacy.png) | `guidelines/privacy.md` |
| Shadows | `/guidelines/shadows` | [Board](artboards/shadows.png) | `shadows.md` |
| Accessibility | `/guidelines/accessibility` | [Board](artboards/accessibility.png) | `accessibility.md` |
| Terminal UI | `/guidelines/tui-guidance` | [Board](artboards/terminal-ui.png) | `tui-guidance.md` |
| Classification and CUI markings | `/guidelines/guidelines/markings` | [Board](artboards/markings.png) | `guidelines/markings.md` |
| Cognitive accessibility | `/guidelines/guidelines/cognitive-accessibility` | [Board](artboards/cognitive-accessibility.png) | `guidelines/cognitive-accessibility.md` |
| Color contrast | `/guidelines/guidelines/color-contrast` | [Board](artboards/color-contrast.png) | `guidelines/color-contrast.md` |
| Content organization and navigation | `/guidelines/guidelines/content-organization-navigation` | [Board](artboards/content-organization-navigation.png) | `guidelines/content-organization-navigation.md` |
| CSS grid layout | `/guidelines/guidelines/css-grid-layout` | [Board](artboards/css-grid-layout.png) | `guidelines/css-grid-layout.md` |
| Email | `/guidelines/guidelines/email` | [Board](artboards/email.png) | `guidelines/email.md` |
| Flashing | `/guidelines/guidelines/flashing` | [Board](artboards/flashing.png) | `guidelines/flashing.md` |
| Focus | `/guidelines/guidelines/focus` | [Board](artboards/focus.png) | `guidelines/focus.md` |
| Iconography | `/guidelines/guidelines/iconography` | [Board](artboards/iconography.png) | `guidelines/iconography.md` |
| Information architecture | `/guidelines/guidelines/information-architecture` | [Board](artboards/information-architecture.png) | `guidelines/information-architecture.md` |
| Keyboard and gestures | `/guidelines/guidelines/keyboard-gestures` | [Board](artboards/keyboard-gestures.png) | `guidelines/keyboard-gestures.md` |
| Metadata and SEO | `/guidelines/guidelines/metadata-seo` | [Board](artboards/metadata-seo.png) | `guidelines/metadata-seo.md` |
| Multimedia and animation | `/guidelines/guidelines/multimedia-animation` | [Board](artboards/multimedia-animation.png) | `guidelines/multimedia-animation.md` |
| Print and PDF | `/guidelines/guidelines/print` | [Board](artboards/print.png) | `guidelines/print.md` |
| Speed and loading | `/guidelines/guidelines/performance` | [Board](artboards/performance.png) | `guidelines/performance.md` |
| Text in graphics | `/guidelines/guidelines/text-graphics` | [Board](artboards/text-graphics.png) | `guidelines/text-graphics.md` |
| Time limits | `/guidelines/guidelines/time` | [Board](artboards/time-limits.png) | `guidelines/time.md` |

**Where a board and the code differ, follow the code.** The boards show each page across the full width. The code puts it in the page frame below, so some parts stack.

## The page frame

Every page with a `::: hero` gets the same frame:

- Breadcrumbs above the hero, and a 760px column.
- "On this page", and Related in a gray box under it. Below 1280px there's no side nav, so Related becomes cards at the end.
- "Keep going", then "Was this page helpful?" and a link to edit the page.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces 17 pages and adds the rest, with their pictures. It also replaces `Guidelines.vue`, the app's own overview.

```bash
cp -R ../design-site-elevation/guidelines/frontend .
```

**2. Connect them.** This puts the pages in the side menu, and the six newer guides in the app's menu and search. The app opens those six in VitePress.

```bash
git apply --3way ../design-site-elevation/guidelines/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** It's at `http://localhost:5175/guidelines/`:

```bash
npm run docs:dev --prefix frontend
```

## Write or change a page

Pages are Markdown only: no HTML layout, classes or styles. The blocks are in
[the writer's guide](../common/BLOCKS.md), and in `frontend/docs/README.md` in the app.

## Before you publish

- **Ask your security office to read Classification and CUI markings.** It's about showing markings clearly, not deciding them. The colors come from
  the Space Force's Astro design system, and other sources give slightly different shades. If your agency has its own, change the `--md-mark-…` values in
  `guide-blocks.css`. Every example is made up.
- **Ask your privacy and records people to read Privacy and sensitive data.** It cites the Privacy Act and NIST, but the wording is ours.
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

- Color contrast shows some pairs that fail, on purpose. Their "Aa" samples are marked as pictures, so a scan skips them.
- Tabs and pickers work with the arrow keys, Home and End.
- [Tested with an automated scan](../README.md#accessibility), but not with a screen reader yet.
