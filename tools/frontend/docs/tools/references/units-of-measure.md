::: hero
eyebrow: Reference
title: Units of measure
description: Look up any unit, and turn px into rem.
spot: references/units-of-measure
reading-time: auto
:::

::: key-points
- 1rem is 16px, unless the reader changed it
- Fixed units ignore the reader’s settings
- Flexible units follow the text, the box or the window
:::

## Turn px into rem

<PxToRem>

When 1rem is 16px, which is the usual default.[^length] For other units, open the [PX converter](app:/tools/px-converter).

</PxToRem>

## Anatomy of a size

::: annotated A size in code
<SizeAnatomy />

1. Number: How many
2. Unit: How big each one is. No space before it
:::

## Units that follow the text

| Unit | One of them is | Use it for |
| --- | --- | --- |
| `rem` | The page’s text size | Text and spacing |
| `em` | This element’s text size | Icons beside text |
| `ch` | The width of a zero | Line length |

Definitions on this page come from MDN.[^length]

## Units that follow the space

| Unit | One of them is | Use it for |
| --- | --- | --- |
| `%` | A hundredth of what it’s measured against | Widths inside a box |
| `fr` | One share of the space left over[^flex] | Grid columns |
| `vw` | A hundredth of the window’s width | Full-width sections |
| `dvh` | A hundredth of the height you can see now | Full-height screens |

## Units that stay put

| Unit | One of them is | Use it for |
| --- | --- | --- |
| `px` | 1/96 of an inch | Borders |
| `pt` | 1/72 of an inch, or about 1.33px | Print |
| `ms` | A thousandth of a second | Movement |
| `deg` | 1/360 of a circle | Turning things |

## Our text sizes in both

Use the name in code. The numbers are here to help you check a design.

| Size | rem | px, by default | Use it for |
| --- | --- | --- | --- |
| **xs** | `0.75rem` | 12px | Captions and labels |
| **sm** | `0.8125rem` | 13px | Table cells |
| **base** | `0.875rem` | 14px | Body, buttons and fields |
| **md** | `1rem` | 16px | Card titles |
| **lg** | `1.25rem` | 20px | Page titles |
| **xl** | `1.5rem` | 24px | Large headings |

## Make it work for everyone

Four numbers to remember.

::: everyone
- {type} 200% | Text can grow this much, and nothing breaks[^resize]
- {monitor} 320px | The narrowest page to test. It shouldn’t scroll sideways[^reflow]
- {mouse-pointer-click} 24px | The smallest a button or link target can be, each way. A few exceptions apply[^target]
- {rows-3} 1.5 | Line height for paragraphs, at least[^lineheight]
:::

::: warning Don’t size text by the window alone
Text set only in `vw` or `vh` won’t grow when people zoom.[^viewport]
:::

## Sources

::: related aside
- [PX converter](app:/tools/px-converter)
- [Typography](/typography)
- [Spacing](/spacing)
- [Responsiveness](app:/getting-started/foundations/responsiveness)
:::

[^length]: MDN Web Docs, "<length>".
  https://developer.mozilla.org/en-US/docs/Web/CSS/length
  {accessed 2026-12-30}
[^flex]: MDN Web Docs, "<flex>".
  https://developer.mozilla.org/en-US/docs/Web/CSS/flex_value
  {accessed 2026-12-30}
[^resize]: W3C, "Understanding SC 1.4.4: Resize Text".
  https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
  {accessed 2026-12-30}
[^reflow]: W3C, "Understanding SC 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}
[^target]: W3C, "Understanding SC 2.5.8: Target Size (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
  {accessed 2026-12-30}
[^lineheight]: MDN Web Docs, "line-height".
  https://developer.mozilla.org/en-US/docs/Web/CSS/line-height
  {accessed 2026-12-30}
[^viewport]: W3C, "Failure of Success Criterion 1.4.4 due to incorrect use of viewport units to resize text".
  https://www.w3.org/WAI/WCAG22/Techniques/failures/F94
  {accessed 2026-12-30}
