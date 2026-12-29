::: hero
eyebrow: Data visualization
title: Dashboard design process
description: Seven stages, from who it is for to how people interact with it. Expect to go back and forth.
spot: foundations/dashboard-process
reading-time: auto
:::

::: key-points
- Start with people and their decisions, not with charts
- Every choice affects the others, so expect to revisit earlier stages
- Use as little interaction as you can
:::

![The seven stages of the design process: 0 context, 1 data, 2 structure, 3 visual representations, 4 page layout, 5 screenspace and 6 interaction, with a loop back to earlier stages.](/svgs/data-viz/figures/process-stages.svg "The stages are a guide, not strict instructions")

## Stage 0: Clarify the context

The more clearly you can answer these, the better your later decisions will be.

::: checklist Questions to answer first
- [ ] **Audience:** who will use it, and what do they know about the data and about charts?
- [ ] **Setting:** what will they see it on, and can they interact with it?
- [ ] **Time:** how long will they have, and how often will they look?
- [ ] **Decisions:** what do they want to decide with the data?
- [ ] **Tasks:** will they look up values, compare or analyze?
- [ ] **Information:** which data is most relevant, and do they need all of it?
:::

Think of real people who might use it. A <a href="/research/user-personas" target="_top">persona</a> can help.

## Stage 1: Choose the data

Which information matters for the tasks in stage 0? Show more of it, or abstract it and show less.

![Data information patterns from more data to less data: detailed dataset, aggregated, filtered, thresholds, derived values and individual values.](/svgs/data-viz/figures/patterns-data-information.svg)

[See the data information patterns](./dashboard-patterns#data-information)

## Stage 2: Plan the structure

A page is whatever people see at once. Can it all go on one?

::: choose How does your information fit together?
- It all fits at once -> [Single page](./dashboard-patterns#structure)
- People go from a summary down to detail -> [Hierarchical](./dashboard-patterns#structure)
- Each page shows a different facet, at the same level -> [Parallel](./dashboard-patterns#structure)
- Pages follow the subject, such as company divisions -> [Semantic](./dashboard-patterns#structure)
- Pages are only loosely related -> [Open](./dashboard-patterns#structure)
:::

## Stage 3: Pick the visuals

Match each visual to the data you chose. Some show more detail and take more space; others are more concise.

![Visual representation patterns from more detail to less detail: tables, text lists, maps, detailed charts, signature charts, gauges and progress bars, trend arrows, pictograms and numbers.](/svgs/data-viz/figures/patterns-visual-representations.svg)

::: tip Guidelines for this stage
- **Show the same data more than one way** where space allows, such as a number with a trend arrow and a signature chart.
- **Cut repetition** by abstracting the data, or by letting people choose what they see.
- **Keep colors consistent:** the same color for the same data, or a clearly different scheme for each chart.
:::

[See the visual representation patterns](./dashboard-patterns#visual-representations)

## Stage 4: Lay out the page

Position should show what belongs together and what matters most.

![Page layout patterns: open, table, stratified, grouped and schematic.](/svgs/data-viz/figures/patterns-page-layout.svg)

::: note Example
Lots of similar information, such as a line chart for each region? Try a table layout, with each widget showing the same thing about its own data.
:::

[See the page layout patterns](./dashboard-patterns#page-layout)

## Stage 5: Fit the screen

Fit everything on one screen, or let people reach the rest by interacting.

![Screenspace patterns from more concise to less concise: screenfit, overflow, detail on demand, parameterized and multiple pages.](/svgs/data-viz/figures/patterns-screenspace.svg)

::: caution Avoid scrolling in analytic dashboards
It makes views harder to compare. Use a single screen or separate pages instead.
:::

[See the screenspace patterns](./dashboard-patterns#screenspace)

## Stage 6: Add interaction

Interaction lets people explore, filter, navigate and personalize. If you can solve it with little or none, do.

![Interaction patterns: exploration, navigation, personalization, and filter and focus.](/svgs/data-viz/figures/patterns-interactions.svg)

[See the interaction patterns](./dashboard-patterns#interactions)

## Check your design

::: checklist Before you ship a dashboard
- [ ] It doesn't overwhelm viewers with data or visual clutter
- [ ] The KPIs are chosen carefully
- [ ] It fits how people already work
- [ ] It shows information, not just data, and nothing is repeated without a reason
- [ ] Charts are arranged symmetrically, grouped by attribute and ordered by time
- [ ] Color is used carefully and means the same thing throughout
- [ ] People can tell what they can interact with
- [ ] It states where the data comes from
:::

::: details More guidelines
- **Balance:** manage complexity, balance data and space, and increase information.
- **Process:** treat design as iterative, and remember that context is very important.
- **Tradeoffs:** weigh screenspace, number of pages, abstraction and interaction against each other.
- **Emphasis:** let more abstract visuals take more space when they matter more, and use individual values, derived values and thresholds to show key points at a glance.
- **Transparency:** state the data source and explain how data was processed. If space is tight, use tooltips or another page.
- **Type:** consider which dashboard type suits your audience, and use its patterns as a checklist.
- **Layout:** choose one that shows how widgets relate. Follow a schema, group by type or task, use a table, or put the most important information at the top.
:::

## Source

Adapted from [Dashboard Design Patterns: process and guidelines](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/processguidelines.md), based on Bach et al. (2023), [Dashboard Design Patterns](https://arxiv.org/abs/2205.00757), *IEEE Transactions on Visualization and Computer Graphics*, 29(1), 342–352.
