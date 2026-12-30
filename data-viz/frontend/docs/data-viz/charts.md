::: hero
eyebrow: Data viz
title: Choosing and designing charts
description: Pick a chart that answers the question, make it clear and honest, and make it work for everyone.
spot: patterns/data-visualization
reading-time: 3
:::

## Choosing a chart

Start with the question people are asking. Then pick the simplest chart that answers it.

| To show | Use | Keep in mind |
| --- | --- | --- |
| How values compare | A bar chart | Sort the bars, and start at zero |
| Change over time | A line chart | Put time along the bottom |
| Parts of a whole | A stacked bar | Use a pie only for two or three parts |
| How values are spread out | A histogram or box plot | Say what each bar or box covers |
| One number | A large figure, with its label and its change | Skip the gauge |

If a table answers the question just as well, use the table.

## Anatomy of a chart

::: annotated A line chart of sign-ups
<AnatomyPicture name="chart" />

1. Title: Says what the chart shows, not only what it's about.
2. Unit: What's being counted, and how often.
3. Zero: Bars always start here. If a line doesn't, say so.
4. One strong color: The line that matters stands out. The rest is gray.
5. Names on the lines: Nobody has to match colors to a legend.
6. Source and date: Where the numbers are from, and how fresh they are.
:::

## Making it clear

| Do | Don't |
| --- | --- |
| Say what the chart shows in its title: "Sign-ups per week, last 12 weeks" | Leave people to work it out |
| Label the axes and the units | Assume people know the units |
| Label the lines themselves | Make people look back and forth to a legend |
| Color what matters, and make the rest gray | Give everything its own bright color |
| Use the design system's chart colors, so the same thing looks the same everywhere | Pick new colors for each chart |
| Start bars at zero | Cut the axis short, which makes small differences look big |
| Draw the data as it is | Add 3D effects, or smooth a line until it hides real changes |

## Being honest about the data

- **Show the gaps.** Say when data is missing, incomplete or still loading. Don't draw a zero where there's no data.
- **Say where it's from.** Name the source, and when it was last updated.
- **Show how sure you are.** Give the range or the number of people asked, if it would change what someone decides.

## Make it work for everyone

::: everyone
- {volume-2} Say it in words | Give every chart a text alternative that states the main finding. Offer the data as a table too.[^nontext]
- {eye} Make it easy to see | Lines, bars and other shapes people need to read the chart have at least 3:1 contrast with the colors next to them.[^contrast]
- {palette} Don't rely on color | Add labels, patterns or markers, so people who can't tell the colors apart can still read it.[^color]
- {keyboard} Make it work with a keyboard | If people can explore the chart, they can do it without a mouse.[^keyboard] Anything that shows on hover also shows on focus.[^hover]
:::

[^nontext]: W3C, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^contrast]: W3C, "Understanding 1.4.11: Non-text Contrast".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^hover]: W3C, "Understanding 1.4.13: Content on Hover or Focus".
  https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
  {accessed 2026-12-30}

::: related aside
- [Dashboard patterns](/data-viz/dashboard-patterns)
- [Data display](/patterns/data-display)
- [Chart builder](app:/tools/chart-builder)
- [Color scale generator](app:/tools/color-scale)
:::
