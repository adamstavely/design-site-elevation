::: hero
eyebrow: Pattern · Feedback
title: Empty states
description: What to show when there is nothing to show yet: a first visit, no results, or a cleared list.
spot: patterns/empty-loading-states
status: Stable
owner: Design systems team
reading-time: auto
:::

::: key-points
- Say why it is empty, then what to do next
- Give one clear action, named as a verb
- Show a skeleton while loading, never an empty state
:::

## What good looks like

::: before-after The same report page, before and after
![Before: the words "No data." alone](img/before.svg)
![After: a heading, a reason and one action](img/after.svg)
:::

## Loading is not empty

While data loads, show its shape. Switch to an empty state only once you know there is nothing.

```motion skeleton
duration: 1400ms
easing: linear
label: Skeleton shimmer
```

## Writing it

::: do
Say what will appear here, and give one next step: "Create an invoice".
:::
::: dont
Joke about it, or offer three equal buttons.
:::

## In our products

::: in-the-wild
![[Product]](img/screenshot-1.svg "Names the next step in the button")
![[Product]](img/screenshot-2.svg "Echoes the search, so people see the typo")
:::

## Before you ship

::: checklist Before you ship an empty state
- [ ] It says why the area is empty
- [ ] It has at most one primary action
- [ ] The action's label is a verb
- [ ] Loading shows a skeleton, not this state
:::

## Files

::: downloads
- [Empty state templates](https://www.figma.com/) {Updated [date]}
- [Spot illustrations](img/after.svg) {[size]}
:::

## Related

::: related
- /examples/colors
- /examples/color-contrast
:::
