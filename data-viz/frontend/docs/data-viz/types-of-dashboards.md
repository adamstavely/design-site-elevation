::: hero
eyebrow: Data viz
title: Types of dashboards
description: Open each type up, and see what it’s made of.
spot: foundations/dashboard-types
reading-time: 5
:::

::: key-points
- Each type is a mix of patterns
- Pick the closest type, then change it
- Use its patterns as a checklist
:::

## Two families

<TypeFamilies cites="segel" />

## Anatomy of each type

Pick a type to see its parts.

<DashboardTypeTabs />

## What each type is made of

Use a column as a checklist.[^types]

<TypeMatrix />

## Which one do you need?

<TypeChooser />

## Make it work for everyone

::: everyone
- {volume-2} Describe a static dashboard in words | If it’s a picture, a screen reader can’t read what’s in it[^nontext]
- {eye} Put a story in reading order | The code goes in the same order as the page[^sequence]
- {zoom-in} Let a mini dashboard grow | When people make the text bigger, nothing is cut off[^resize]
- {keyboard} Make every control work by keyboard | Analytic dashboards have the most: filters, tabs and details[^keyboard]
- {download} Offer the data as a file | People can use it in a tool that suits them
:::

[^segel]: Segel and Heer, IEEE Transactions on Visualization and Computer Graphics, 2010, "Narrative Visualization: Telling Stories with Data".
  https://doi.org/10.1109/TVCG.2010.179
  {referenced}
[^keyboard]: W3C, "Understanding 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^types]: Dashboard Design Patterns project, "Dashboard Design Patterns: Types".
  https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/types.md
  {adapted, accessed 2026-12-30}
[^nontext]: W3C, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^sequence]: W3C, "Understanding 1.3.2: Meaningful Sequence".
  https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html
  {accessed 2026-12-30}
[^resize]: W3C, "Understanding 1.4.4: Resize Text".
  https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
  {accessed 2026-12-30}

::: related aside
- [Dashboard patterns](/data-viz/dashboard-patterns)
- [Dashboard design process](/data-viz/dashboard-design)
- [Dashboard design tradeoffs](/data-viz/dashboard-tradeoffs)
- [Choosing and designing charts](/data-viz/charts)
:::
