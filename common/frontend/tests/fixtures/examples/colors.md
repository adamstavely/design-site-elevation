::: hero
eyebrow: Foundations · Guideline
title: Colors
description: Semantic colour tokens for every surface, text and state, in light and dark. Pick by job, never by hue.
spot: foundations/colors
status: Stable
badges: WCAG 2.2 AA
updated: 2026-12-12
owner: Design systems team
reading-time: auto
:::

::: key-points
- Pick a colour by the job it does, never by its hue
- Body text needs 4.5:1 against its background, in both themes
- Never let colour be the only way something is shown
:::

## Brand and status colours

Every colour comes from a [[design token]]. Use the token, not the value: the value changes between themes, the token doesn't.

```swatches
accent accent-hover accent-text
status-success-fg status-warning-fg status-danger-fg
```

## Text on surfaces

Each text token is checked against the default surface in both themes.

```tokens status
```

## Using colour

::: do
![A form error with an icon and a message](img/card-focus.svg)

Pair colour with an icon or words, so the meaning survives without it.
:::
::: dont
Use red or green alone to say something passed or failed.
:::

::: accessibility
Body text needs a [[contrast ratio]] of at least 4.5:1, and large text 3:1.[^wcag-contrast] Colour must never be the only way information is shown.[^wcag-color]
:::

## Related

::: related
- /examples/color-contrast
- /examples/empty-states
- /examples/tabs
:::

[^wcag-contrast]: W3C, Understanding WCAG 2.2: 1.4.3 Contrast (Minimum).
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  {quoted}
[^wcag-color]: W3C, Understanding WCAG 2.2: 1.4.1 Use of Color.
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {adapted}
