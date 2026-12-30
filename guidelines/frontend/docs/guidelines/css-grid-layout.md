::: hero
eyebrow: Guideline · Layout
title: CSS grid layout
description: Line up pages and panels with CSS grid, so they adapt to any screen without a pile of breakpoints.
spot: guidelines/css-grid-layout
reading-time: auto
:::

::: key-points
- Grid for rows and columns together; flexbox for a single line
- Let columns wrap on their own before you add a breakpoint
- Keep the order in the HTML the same as the order on screen
:::

## Anatomy of a page at three widths

The same HTML each time. At 320px, nothing scrolls sideways.[^reflow]

::: annotated One page at three widths
<GridWidths />

1. Header: `grid-column: 1 / -1` spans every column
2. Content: `minmax(0, 1fr)` takes the space that’s left
3. Side panel: A fixed `14rem`, then under the content on phones
4. Cards: `auto-fit` gives four, two or one, whatever fits
:::

## The code

```css
.page {
  display: grid;
  gap: 1.5rem;
}
.page-cards {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
}

@media (min-width: 768px) {
  .page { grid-template-columns: minmax(0, 1fr) 14rem; }
  .page-header, .page-cards { grid-column: 1 / -1; }
}
```

## Grid or flexbox?

::: cards 2
### Grid {layout-grid}
- Rows and columns that line up
- Page layouts, card grids, forms
- You decide the columns, content fills them

### Flexbox {arrow-left-right}
- One line of things
- Toolbars, button rows, tags
- Content decides the size
:::

## Keep the order honest

Grid can move things on screen without moving them in the HTML. Screen readers and the Tab key follow the HTML.[^seq]

::: do
<GridOrder />

Write the HTML in reading order, then place it.
:::
::: dont
<GridOrder moved />

Use `order` to rearrange things people read or tab through.
:::

## Gaps

Use steps from the [spacing scale](/spacing).

| Gap | Between |
| --- | --- |
| `0.5rem` 8px | Buttons, small controls |
| `1rem` 16px | Cards, form fields |
| `1.5rem` 24px | Groups, and content beside a side panel |

## Make it work for everyone

::: everyone
- {keyboard} Follow the Tab key | Press it all the way through. The ring should move the way you read[^order]
- {zoom-in} Let rows grow | Use `minmax(4rem, auto)`, not a fixed height, so bigger text isn’t cut off[^resize]
- {volume-2} Mark the parts of the page | With `header`, `nav` and `main`, screen readers can jump between them[^relations]
- {eye} Don’t lay out a page with a table | Screen readers would read out rows and columns that mean nothing[^relations]
:::

## Before you ship

::: checklist CSS grid layout checklist
- [ ] Works at 320px wide with no sideways scrolling
- [ ] Columns use `minmax(0, 1fr)`, so long words don’t push them wider[^mdn]
- [ ] Reading order matches the HTML
- [ ] Gaps come from the spacing scale
- [ ] Wide tables scroll inside their own box
- [ ] Tested at 400% zoom
:::

## Sources

::: related aside
- [Spacing](/spacing)
- [Responsiveness](app:/getting-started/foundations/responsiveness) {site/responsiveness}: Layouts that work at every size.
- [Layout patterns](app:/patterns/layout) {patterns/pattern-overview}: Page structures that work.
- [Focus](/guidelines/focus)
:::

[^mdn]: MDN, "CSS grid layout".
  https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
  {accessed 2026-12-29}
[^reflow]: W3C, WCAG 2.2, "Understanding 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow
  {accessed 2026-12-29}
[^seq]: W3C, WCAG 2.2, "Understanding 1.3.2: Meaningful Sequence".
  https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence
  {accessed 2026-12-29}
[^order]: W3C, "Understanding SC 2.4.3: Focus Order".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
  {accessed 2026-12-30}
[^resize]: W3C, "Understanding SC 1.4.4: Resize Text".
  https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
  {accessed 2026-12-30}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
