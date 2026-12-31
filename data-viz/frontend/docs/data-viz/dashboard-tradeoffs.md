::: hero
eyebrow: Data viz
title: Dashboard design tradeoffs
description: Find your situation, and see what to give up.
spot: foundations/dashboard-tradeoffs
reading-time: 3
:::

::: key-points
- Something is always fixed. Find it first
- Give a little in one or two places
- Check it with the people who’ll use it
:::

## Find your situation

The lock shows what you can’t change.

<DashboardSituations cites="process" />

## How they pull on each other

Change one, and at least one of the others has to move.[^tradeoffs]

<GuideFigure name="figures/tradeoffs-parameters" alt="Space, pages, summarizing and interaction, with arrows between all four. Less of one means more of the others." />

## What to give up

Read across. Pick one, or a little of several.[^tradeoffs]

<GiveUpTable />

## Easy to get wrong

::: do
<RuleExample name="tablet-less" />

Take things out until it’s easy to read on a tablet.
:::
::: dont
<RuleExample name="tablet-shrunk" />

Shrink the whole laptop screen until it fits.
:::

## Before you decide

::: checklist
- [ ] You know what’s fixed
- [ ] You know what people need to compare
- [ ] You tried it on a tablet
- [ ] You counted the steps by keyboard
:::

## Make it work for everyone

::: everyone
- {zoom-in} Plan for less space | At 400% zoom, only a quarter of the width is left[^reflow]
- {eye} Put the number beside a small chart | A tiny line shows the shape. The number and a few words say what it means[^nontext]
- {keyboard} Count the steps by keyboard | Every filter and tab is one more stop on the way to the data[^keyboard]
- {layout-dashboard} Keep every page in the same order | With more pages, people rely on finding things where they were last time[^consistent]
:::

[^reflow]: W3C, "Understanding 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}
[^process]: Dashboard Design Patterns project, "Dashboard Design Patterns: Process and Guidelines".
  https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/processguidelines.md
  {accessed 2026-12-30}
[^tradeoffs]: Dashboard Design Patterns project, "Dashboard Design Patterns: Tradeoffs".
  https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/tradeoffs.md
  {adapted, accessed 2026-12-30}
[^nontext]: W3C, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^consistent]: W3C, "Understanding 3.2.3: Consistent Navigation".
  https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html
  {accessed 2026-12-30}

::: related aside
- [Dashboard patterns](/data-viz/dashboard-patterns)
- [Dashboard design process](/data-viz/dashboard-design)
- [Types of dashboards](/data-viz/types-of-dashboards)
- [Choosing and designing charts](/data-viz/charts)
:::
