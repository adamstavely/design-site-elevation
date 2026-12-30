::: hero
eyebrow: Data viz
title: Dashboard design process
description: Plan it on one page, then follow one dashboard from start to finish.
spot: foundations/dashboard-process
reading-time: 6
:::

::: key-points
- Fill in the plan before you open a design tool
- Make six choices, and go back when you need to
- Check it with the person you named
:::

## 1. Fill in the plan

Here’s one that’s filled in. Maya and her offices are made up. Type over it to make your own.

<DashboardPlan />

## 2. Follow one dashboard

Six choices turn Maya’s plan into a screen. Each one affects the others.[^process]

<DashboardChoices />

## 3. Sketch it, then ask

<SketchAndAsk />

## The finished dashboard

<FinishedDashboard />

## What changed along the way

The choices aren’t a straight line.[^process]

::: rows
- {map} A map of the offices came out | Three bars said more in less space | [Visuals](#choice-visuals)
- {hash} “Waiting” got a comparison | Maya asked, “Is 48 a lot?” | [Data](#choice-data)
- {list-filter} A second menu came out | Nobody used it | [Interaction](#choice-interaction)
:::

## Easy to get wrong

::: do
<RuleExample name="number-compared" />

Compare a number to something, so it means something.[^process]
:::
::: dont
<RuleExample name="number-alone" />

Leave people to work out if 48 is a lot.
:::
::: do
<RuleExample name="answer-first" />

Put the answer at the top, and the reason under it.[^process]
:::
::: dont
<RuleExample name="same-weight" />

Give every chart the same weight.
:::

## Twenty tips, in five groups

You don’t need all of them every time.[^process]

::: cards 2 heads checks
### Keep it calm
- Don’t overwhelm people
- Cut the clutter
- Leave out data they don’t need
- Leave out repeats
- Break up what’s complicated

### Make it useful
- Choose key numbers with care
- Say what the data means
- Balance how much you show with the space you have
- Make each part tell people something

### Put it in order
- Group charts by what they’re about
- Put charts in time order
- Line charts up evenly
- Do the same thing the same way

### Fit how people work
- Match how they already work
- Remember where they’ll use it
- Make it clear what they can press
- Keep improving it

### Earn trust
- Say where the data comes from
- Use color with care
- Make it look well made
:::

## Make it work for everyone

::: everyone
- {users} Ask people with disabilities what they need | At the start, before you choose a chart
- {volume-2} Put the main finding in words | “Visits are up 8% since May” also reaches people who can’t see the chart[^nontext]
- {keyboard} Try every filter without a mouse | And say when the numbers change: “Showing 12 sites”[^keyboard][^status]
- {zoom-in} Zoom in to 400% | The one screen you planned won’t fit. Let the charts stack[^reflow]
:::

## Before you ship

::: checklist
- [ ] One person and one decision are written down
- [ ] Every number has something to compare it to
- [ ] It says when the data changed
- [ ] It works at 400% zoom
- [ ] You tried it with a screen reader
- [ ] Someone who’ll use it has tried it
:::

[^process]: Dashboard Design Patterns project, "Dashboard Design Patterns: Process and Guidelines".
  https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/processguidelines.md
  {adapted, accessed 2026-12-30}
[^nontext]: W3C, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^reflow]: W3C, "Understanding 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}

::: related aside
- [Dashboard patterns](/data-viz/dashboard-patterns)
- [Dashboard design tradeoffs](/data-viz/dashboard-tradeoffs)
- [Types of dashboards](/data-viz/types-of-dashboards)
- [Research methods](/hcd/research-methods)
:::
