::: hero
eyebrow: Guideline · Accessibility
title: Contrast
description: How far apart text and its background need to be, so everyone can read the interface in both themes.
spot: guidelines/color-contrast
badges: WCAG 2.2 AA
owner: Design systems team
reading-time: auto
:::

::: key-points
- Body text needs 4.5:1 against its background
- Large text, icons and control borders need 3:1
- Check both themes, and every state: hover, focus, selected
:::

## The minimums

Every pair of colours has a [[contrast ratio]]. WCAG sets the minimums.[^contrast][^non-text] Our tokens are built to meet them, so picking by token is usually enough.

::: steps
1. Body text: 4.5:1. Anything under 24px, or under 18.66px bold.
2. Large text: 3:1. 24px and up, or 18.66px bold and up.
3. Shapes that carry meaning: 3:1. Icons, input borders, focus rings, chart marks.
:::

## Check a pair

Start from a token. Switch themes to check both.

```tool contrast-checker
text: accent-text
background: surface
```

## Text tokens

```tokens
accent-text text-primary text-secondary text-muted
```

## Questions

::: faq
### Do disabled controls need 4.5:1? {states}
No. WCAG exempts controls that can't be used.[^contrast] Keep them readable anyway, so people can see what will become available.

### What about text on images? {images}
Measure against the lightest part of the image behind the text, or put a solid backing behind it.
:::

## Before you ship

::: checklist
- [ ] Body text meets 4.5:1 in both themes
- [ ] Icons and borders meet 3:1
- [ ] The focus ring meets 3:1 against both neighbours
- [ ] Hover and selected states are checked too
:::

[^contrast]: W3C, Understanding WCAG 2.2: 1.4.3 Contrast (Minimum).
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  {quoted}
[^non-text]: W3C, Understanding WCAG 2.2: 1.4.11 Non-text Contrast.
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
  {adapted}
