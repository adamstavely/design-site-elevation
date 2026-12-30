::: hero
eyebrow: Guideline · Accessibility
title: Color contrast
description: How far apart text and its background need to be, so everyone can read the interface in both themes.
spot: guidelines/color-contrast
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- Text needs 4.5:1 against its background
- Large text, icons, control borders and focus rings need 3:1
- Check both themes, and every state: hover, focus, selected
:::

## Check a pair

Pick a text color and a background. The answer covers both sizes.

```tool contrast-checker
text: accent-text, text-primary, text-secondary, app-link, accent, status-success-fg, status-warning-fg, status-danger-fg, app-text-on-action
background: accent-subtle, surface-raised, surface-sunken, app-action, status-success-bg, status-warning-bg, status-danger-bg
```

## Measured on a real screen

The same card in both themes, with the ratio of every part.

::: annotated A card in light and dark, with the contrast of each part
<ContrastCard scheme="light" />
<ContrastCard scheme="dark" />

1. Heading: Large or not, our text color passes easily
2. Secondary text: Softer, and still well over 4.5:1
3. Link: Underlined too, so color isn’t the only clue
4. Field border: A shape people need to find: 3:1
5. Error: An icon and words carry the meaning
6. Button label: Measured against the button, not the page
:::

## Pairs you can trust

Rows are text colors, columns are backgrounds, in the light theme.

```contrast-pairs Text colors on backgrounds
On | White surface-raised | Page surface-sunken | Accent tint accent-subtle | Navy app-action
Text | text-primary
Secondary | text-secondary
Link | app-link
Accent text | accent-text
Accent | accent
Warning | status-warning-fg
Border | border-strong
```

## The minimums

The ratio runs from 1:1, the same color, to 21:1, black on white.[^contrast] [^nontext]

::: numbers
- 4.5:1 | Text | Under 24px, or under 18.67px bold
- 3:1 | Large text | 24px and up, or 18.67px bold and up
- 3:1 | Shapes with meaning | Icons, field borders, focus rings, chart marks
:::

## Questions

::: faq plain Questions about contrast
### Do disabled controls need 4.5:1? {States}
No. WCAG exempts inactive controls, and text that’s only decoration. Keep them readable anyway, so people can see what will become available.

### What about logos? {Brand}
Logos are exempt. Words next to a logo aren’t.

### And text on a photo? {Images}
It needs the same ratio against the part of the photo behind it. Add a solid panel or a dark layer. See [Text in graphics](/guidelines/text-graphics).

### Is AAA worth aiming for? {Level}
For long reading, yes: 7:1, or 4.5:1 for large text. It isn’t required.
:::

## Before you ship

::: checklist Color contrast checklist
- [ ] Text is 4.5:1 or more
- [ ] Large text and icons are 3:1 or more
- [ ] Field borders and focus rings are 3:1 or more
- [ ] Hover, focus and selected states pass too
- [ ] Both light and dark pass
- [ ] Nothing relies on color alone[^usecolor]
:::

## Sources

::: related aside
- /colors
- [Contrast checker](app:/tools/color-contrast) {foundations/color-palettes}: Test a pair of colors.
- [Focus](/guidelines/focus)
- [Text in graphics](/guidelines/text-graphics)
:::

[^contrast]: W3C, WCAG 2.2, "Understanding 1.4.3: Contrast (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
  {accessed 2026-12-29}
[^nontext]: W3C, WCAG 2.2, "Understanding 1.4.11: Non-text Contrast".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
  {accessed 2026-12-29}
[^usecolor]: W3C, WCAG 2.2, "Understanding 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color
  {accessed 2026-12-29}
