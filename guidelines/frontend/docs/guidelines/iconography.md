::: hero
eyebrow: Guideline · Foundations
title: Iconography
description: Icons help people spot things faster. Use one set, one meaning for each icon, and words beside most of them.
spot: guidelines/iconography
badges: Lucide
reading-time: auto
:::

::: key-points
- Use Lucide icons, and no other set
- One icon, one meaning, everywhere
- Add a word unless the icon is one of the few everyone knows
:::

## Anatomy of an icon

Drawn on a 24 by 24 grid, so every icon has the same weight.[^lucide]

::: annotated An icon and its parts
<IconAnatomy />

1. 24 × 24 grid: Scales cleanly to every size we use
2. 2px stroke, round ends: Never fill an icon to show it’s selected
3. Clear edges: At least 1px of space, so icons line up
4. 14, 16 or 20px: Nothing between, nothing smaller
:::

## What’s the icon doing?

Four cases. The answer decides the words and the code.

| The icon is | Example | Do this | Tooltip |
| --- | --- | --- | --- |
| Beside a word | <IconCase kind="word" /> | Hide it from screen readers | No |
| Alone, in a button | <IconCase kind="button" /> | Name the button for what it does | Yes |
| Alone, showing a status | <IconCase kind="status" /> | Add a word. If there’s no room, name the icon | Yes |
| Just decoration | <IconCase kind="decoration" /> | Hide it, or leave it out | No |

## With or without words?

::: do
<IconWords />

Put a word beside it. People don’t have to guess.
:::
::: dont
<IconWords alone />

Leave people to work out what an unusual icon does.
:::

::: info These can stand alone
Search, close, and the arrows for back and next. Give each one a name for screen readers, and a tooltip.
:::

## One icon for each job

Before you pick a new icon, check whether the job already has one.

```icon-set
Do | plus Add, pencil Edit, trash-2 Delete, download Download, upload Upload, copy Copy, share-2 Share, save Save
Find | search Search, funnel Filter, arrow-up-down Sort, eye Show
Move | arrow-right Go on, arrow-left Go back, chevron-down Open, x Close
Tell | circle-check Success, triangle-alert Warning, circle-x Error, info Information
```

## In code

A screen reader should hear the meaning once.[^nontx]

Beside a word, hide the icon:

```html
<button>
  <svg aria-hidden="true">…</svg>
  Archive
</button>
```

On its own, name the button:

```html
<button aria-label="Close">
  <svg aria-hidden="true">…</svg>
</button>
```

## Make it work for everyone

::: everyone
- {languages} Don’t count on everyone knowing it | The same picture can mean different things to different people
- {message-circle} Match the name to the words | If the button says “Search”, its spoken name does too, so people can say it to press it[^lin]
- {zoom-in} Let icons grow with the text | When someone makes text bigger, the icon beside it should follow
- {palette} Use the color of the text | With `currentColor`, icons still show when people pick their own colors[^forced]
:::

## Before you ship

::: checklist Iconography checklist
- [ ] The icon is from Lucide
- [ ] It means the same thing everywhere
- [ ] Decorative icons are hidden from screen readers
- [ ] Icon-only buttons have a name and a tooltip
- [ ] Icon-only buttons are at least 24 by 24px[^target]
- [ ] Icons that carry meaning are 3:1[^nontext]
:::

## Sources

::: related aside
- [Icon library](app:/design-assets/icons) {foundations/icon-library}: Browse and copy icons.
- [Color contrast](/guidelines/color-contrast) {guidelines/color-contrast}: Text people can read, in both themes.
- [Buttons](/components/buttons) {foundations/component-button}: Types, sizes and states.
- [Accessibility](/accessibility)
:::

[^lucide]: Lucide, "Icon design guide".
  https://lucide.dev/guide/design/icon-design-guide
  {accessed 2026-12-29}
[^nontx]: W3C, WCAG 2.2, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content
  {accessed 2026-12-29}
[^nontext]: W3C, WCAG 2.2, "Understanding 1.4.11: Non-text Contrast".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
  {accessed 2026-12-29}
[^target]: W3C, WCAG 2.2, "Understanding 2.5.8: Target Size (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
  {accessed 2026-12-29}
[^lin]: W3C, "Understanding SC 2.5.3: Label in Name".
  https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
  {accessed 2026-12-30}
[^forced]: MDN, "forced-colors".
  https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
  {accessed 2026-12-30}
