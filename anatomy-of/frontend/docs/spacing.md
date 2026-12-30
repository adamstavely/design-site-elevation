::: hero
eyebrow: Foundations
title: Spacing
description: Spacing uses steps of 4px, with a few half steps for the inside of small controls.
spot: foundations/spacing
reading-time: auto
:::

## Anatomy of a card's spacing

The blue areas are space. Every one is a step on the scale.

::: annotated side A share dialog with its spacing shown
<SpaceCard />

- 4px: Between a label and its hint
- 8px: Between buttons
- 12px: The sides of a field
- 20px: Inside a card, panel or dialog
- 24px: Between groups in a section
:::

## The whole scale

```space-scale
1 | 4 | Between a label and its hint
2 | 8 | Between an icon and text, between buttons
3 | 12 | The sides of a button or field
4 | 16 | Between cards, inside a small card
5 | 20 | Inside a card, panel or dialog
6 | 24 | Between groups in a section
8 | 32 | Between small sections
12 | 48 | Between page sections
```

Half steps (6px, 10px, 14px) are for controls, table cells and pills.

## Control sizes

Heights stay the same everywhere, so controls line up in a row.

<ControlSizes />

## Corners

Small things get small corners. Enlarged to show the curve.

```corners
6px | Buttons and other small controls
8px | Fields, segmented controls
9px | Icon tiles, callouts
12px | Cards, panels, dialogs
Fully round | Status pills, avatars
```

## Group by distance

::: do
<FieldPair />

Keep things that belong together closer than things that don't.
:::
::: dont
<FieldPair even />

Space everything evenly. It's hard to tell which label goes with which field.
:::

::: cards 3
### Group by distance
Things that belong together sit closer than things that don't.

### Space the container
Use `gap` on the container instead of margins on each child.

### Stay on the scale
Use steps from the scale. If nothing fits, ask before adding one.
:::

## In code

Put `gap` on the container, so children need no margins.

```css
.toolbar {
  display: flex;
  gap: 0.5rem; /* 8px */
}
```

## Make it work for everyone

::: everyone
- {hand} Leave room to press | Make things at least 24 by 24px, or leave enough space around them[^target]
- {zoom-in} Let text push the box | Use `min-height`, not `height`, so bigger text isn't cut off[^resize]
- {eye} Allow for wider spacing | Some people spread out lines and letters to read. Nothing should overlap[^textspace]
- {volume-2} Group things in the code too | Space shows a group. A heading or a list says it[^relations]
:::

## Sources

::: related aside
- [CSS grid layout](/guidelines/css-grid-layout) {guidelines/css-grid-layout}: Line up pages and panels.
- [Typography](/typography)
- [Shadows](/shadows)
- [Responsiveness](app:/getting-started/foundations/responsiveness) {site/responsiveness}: Layouts that work at every size.
:::

[^target]: W3C, "Understanding SC 2.5.8: Target Size (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
  {accessed 2026-12-30}
[^resize]: W3C, "Understanding SC 1.4.4: Resize Text".
  https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
  {accessed 2026-12-30}
[^textspace]: W3C, "Understanding SC 1.4.12: Text Spacing".
  https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
  {accessed 2026-12-30}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
