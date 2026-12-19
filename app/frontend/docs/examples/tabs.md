::: hero
eyebrow: Component · Navigation
title: Tabs
description: Switches between views of the same thing, in place, without leaving the page.
status: Stable
badges: WCAG 2.2 AA
owner: Design systems team
reading-time: auto
:::

::: key-points
- Use tabs for views of the same thing, not for steps in a flow
- Keep labels to one or two words, and never wrap them
- Arrow keys move between tabs; Tab moves into the panel
:::

## Which one to use

::: choose What changes when someone picks an option?
- A different view of the same thing -> Tabs
- A setting, applied straight away -> [Segmented control](/examples/colors)
- They go to a different page -> [Links](/examples/colors)
:::

## Anatomy

::: anatomy
```preview
<UiButton variant="primary" icon="plus">New project</UiButton>
```
1. Container: Pill shaped, at least 44px tall
2. Icon {.ui-button-icon}: Optional, before the label
3. Label {.ui-button-icon + span}: A verb in sentence case
:::

## Code

::: code-tabs Framework
```vue
<UiTabs v-model="tab">
  <UiTab value="overview">Overview</UiTab>
  <UiTab value="code">Code</UiTab>
</UiTabs>
```
```html
<div role="tablist" aria-label="Documentation">
  <button role="tab" aria-selected="true">Overview</button>
  <button role="tab" aria-selected="false">Code</button>
</div>
```
:::

## Keyboard

Tabs follow the tabs pattern in the ARIA Authoring Practices Guide.[^apg]

::: keys
Tab        | Moves focus to the selected tab, then into the panel
Left Right | Moves to the previous or next tab | In the tab list
Home End   | Moves to the first or last tab    | In the tab list
Enter Space| Shows the focused tab's panel     | Manual mode only
:::

## Reordering :badge[Beta]

People can drag tabs to reorder them. The `closable` prop :since[3.1] adds a close button to each tab. `variant="pill"` :deprecated[Use the segmented control]

## Migrating from pill tabs

```migrate 3.0 "Pill tabs move to the segmented control"
- <UiTabs variant="pill" v-model="view">
+ <UiSegmented v-model="view">
> Affects anyone using pill tabs.
```

## Questions

::: faq
### Can I put tabs inside tabs? {nesting}
Avoid it. Two rows of tabs make it hard to tell which level you are on. Split the content into pages instead.

### How many tabs is too many? {layout}
If the labels don't fit on one line at your narrowest layout, there are too many.

### Should the URL change with the tab? {routing}
Yes, when people will want to share or come back to a tab.
:::

[^apg]: W3C, ARIA Authoring Practices Guide: Tabs pattern.
  https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
  {adapted}
