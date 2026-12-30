::: hero
eyebrow: Guideline · Accessibility
title: Focus
description: Show people using a keyboard where they are, and move them to the right place when something opens or closes.
spot: guidelines/focus
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- Every control shows the focus ring. Never remove it
- Tab order follows reading order
- When something opens, focus goes in. When it closes, focus goes back
:::

## Follow the keyboard

Press :key[Tab] seven times. Focus moves the way you’d read it.

::: annotated A form in the order the keyboard visits it
<FocusOrder />

1. Skip link: Hidden until it’s focused. Jumps to 4.
2. Menu: Left to right
3. Next menu item: Menu links are ordinary Tab stops
4. First field: Where the skip link lands
5. Second field: Across, then down
6. Main button: Shown focused here
7. Cancel: Then the footer
:::

## Anatomy of a focus ring

One ring for every control, in both themes. It appears for the keyboard, not for a mouse click.

::: annotated side The focus ring, enlarged
<FocusRing />

1. 2px solid accent: 4.5:1 on white. Shapes need 3:1.
2. 2px gap: So the ring stands apart from a dark button.
:::

```css
:focus-visible {
  outline: 2px solid var(--tc-focus-ring);
  outline-offset: 2px;
}
```

## Where focus goes

People should never lose their place, or get stuck.[^trap] [^apg]

| When this happens | Focus goes to | On close, back to |
| --- | --- | --- |
| Dialog | The first field, or the heading if it’s long | The button that opened it. :key[Esc] closes it |
| Menu | The first item | The menu button. :key[Esc] closes it |
| Toast | Nowhere. Announce it instead | Doesn’t apply |
| Form with errors | The error summary, or the first field with an error | Doesn’t apply |
| Deleted row | The next row, or the list’s heading | Doesn’t apply |
| New page | The top of the page, or its h1 | Doesn’t apply |

## Do and don’t

::: do
<FocusInView />

Leave room for the ring, and keep it in view.
:::
::: dont
<FocusInView hidden />

Hide the focused control under a sticky bar.[^fobs]
:::

## What’s required

| Rule | Level | We meet it with |
| --- | --- | --- |
| Focus is visible[^fvis] | AA | The ring, on everything |
| Focus isn’t fully hidden[^fobs] | AA | `scroll-padding` the height of sticky bars |
| No keyboard trap[^trap] | A | Esc closes; Tab always gets out |
| The indicator is big and strong enough[^fapp] | AAA | 2px all the way around, 3:1 against no focus |

## Before you ship

::: checklist Focus checklist
- [ ] Tab through the whole page and never lose the ring
- [ ] Tab order matches reading order
- [ ] Nothing uses a `tabindex` above 0
- [ ] Dialogs keep focus inside until they close
- [ ] Closing returns focus to where it was
- [ ] Sticky bars never cover the focused control
:::

## Sources

::: related aside
- [Keyboard and gestures](/guidelines/keyboard-gestures)
- [Accessibility](/accessibility)
- [Color contrast](/guidelines/color-contrast) {guidelines/color-contrast}: Text people can read, in both themes.
- [CSS grid layout](/guidelines/css-grid-layout)
:::

[^fvis]: W3C, WCAG 2.2, "Understanding 2.4.7: Focus Visible".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-visible
  {accessed 2026-12-29}
[^fobs]: W3C, WCAG 2.2, "Understanding 2.4.11: Focus Not Obscured (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum
  {accessed 2026-12-29}
[^fapp]: W3C, WCAG 2.2, "Understanding 2.4.13: Focus Appearance".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance
  {accessed 2026-12-29}
[^trap]: W3C, WCAG 2.2, "Understanding 2.1.2: No Keyboard Trap".
  https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap
  {accessed 2026-12-29}
[^apg]: W3C, "ARIA Authoring Practices Guide".
  https://www.w3.org/WAI/ARIA/apg/
  {accessed 2026-12-29}
