::: hero
eyebrow: Foundations
title: Typography
description: One typeface, a small set of sizes and three weights. Hierarchy comes from size and spacing, not from many styles.
spot: foundations/typography
badges: Inter
reading-time: auto
:::

## Typeface

```typeface Inter
**Everything on screen.** One typeface for headings, text and controls.

`const save = true` Code uses the system's monospace font.
```

## Type scale

Eight sizes, shown at their real size.

```type-scale
2xl | 32 / 40 | Build with the system | The one large heading on a landing page
xl | 24 / 32 | Token library | Page titles
lg | 20 / 28 | Dictionaries | Section headings
md | 16 / 24 | Share this report | Card, panel and dialog titles
base | 14 / 20 | Saved from Token studio. | Body text, buttons and fields
sm | 13 / 18 | Updated by the platform team | Table cells, descriptions
xs | 12 / 16 | Date created | Field labels, table headings, captions
2xs | 11 / 14 | Ready | Status pills only
```

## Weights

```type-weights
Regular | 400 | Body text
Medium | 500 | Buttons, table headings
Semibold | 600 | Headings and field labels
```

Bold (700) isn't used in the interface.

## Guidelines

::: cards 3
### Headings
- One `h1` per page, and don't skip levels
- Sentence case: "Token library", not "Token Library"
- No labels in capitals. They're slower to read

### Body text
- Lines of about 75 characters[^lines]
- `rem` sizes, so text grows when someone raises their browser's text size[^resize]

### Links
- The link color, not the accent
- Underlined inside a paragraph
- The destination, not "Click here"[^links]
:::

## Anatomy of a page's type

::: annotated A page about permits, with its type styles numbered
<TypeAnatomy />

1. Page title: 24px semibold. One on each page
2. Section heading: 20px semibold. Names what comes next
3. Body text: 14px regular
4. Link: The size of the text around it, underlined
5. Field label: 12px semibold, above the field
:::

In code:

```html
<h1 class="text-xl font-semibold tracking-tight">Token library</h1>
<h2 class="text-lg font-semibold tracking-tight">Dictionaries</h2>
<p class="text-base">Saved from Token studio.</p>
```

## Make it work for everyone

::: everyone
- {volume-2} Use a real heading, not big bold text | Screen readers use headings to jump around[^relations]
- {zoom-in} Try it at double the text size | Nothing should be cut off, covered or lost[^resize]
- {eye} Let people change the spacing | Don't fix the height of a box with text in it[^textspace]
- {accessibility} Line text up on the left | Stretching it to both edges leaves gaps that are hard to read across[^lines]
:::

## Sources

::: related aside
- [Colors](/colors)
- [Spacing](/spacing)
- [Text in graphics](/guidelines/text-graphics) {guidelines/text-graphics}: Real text, not pictures of it.
- [Writing and content](app:/getting-started/foundations/writing-content) {site/writing-content}: Write for people, in plain language.
:::

[^lines]: W3C, Understanding WCAG 2.2: 1.4.8 Visual Presentation.
  https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
  {accessed 2026-12-29}
[^resize]: W3C, Understanding WCAG 2.2: 1.4.4 Resize Text.
  https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
  {accessed 2026-12-29}
[^links]: W3C, Understanding WCAG 2.2: 2.4.4 Link Purpose (In Context).
  https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
  {accessed 2026-12-29}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^textspace]: W3C, "Understanding SC 1.4.12: Text Spacing".
  https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
  {accessed 2026-12-30}
