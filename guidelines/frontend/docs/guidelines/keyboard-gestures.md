::: hero
eyebrow: Guideline · Interaction
title: Keyboard and gestures
description: Everything works from a keyboard, and every gesture has a simpler way to do the same thing.
spot: guidelines/keyboard-gestures
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- If a mouse can do it, a keyboard can too
- Swipes, drags and pinches always have a button as well
- Use the keys people already know
:::

## Every gesture has a simple way

Not everyone can swipe, drag or hold steady.[^gest] [^drag] [^motion]

::: swaps cards
- {hand} Swipe a row to delete | A Delete button in the row
- {grip-vertical} Drag to reorder | Move up and Move down buttons
- {zoom-in} Pinch to zoom | Plus and minus buttons
- {sliders-horizontal} Drag a slider | Arrow keys, or a number field
- {undo-2} Shake to undo | An Undo button
- {mouse-pointer-click} Hover to see more | Show it on focus and tap as well
:::

## Dragging, done both ways

The handle is for a mouse. The buttons are for everyone else.

::: annotated A list that can be dragged or moved with buttons
<DragList />

1. Drag handle: For a mouse or a finger
2. Move buttons: For a keyboard, a switch or voice
3. An announcement: Tells a screen reader where it landed
:::

## Keys by component

People already know these. Our components follow them, so you only need this when you build your own.[^apg]

| Component | Move | Use | Leave |
| --- | --- | --- | --- |
| Button | :key[Tab] | :key[Enter Space] | None |
| Link | :key[Tab] | :key[Enter] | None |
| Checkbox | :key[Tab] | :key[Space] | None |
| Radio group | :key[↑ ↓] | Moving selects | :key[Tab] |
| Tabs | :key[← →] | Moving selects | :key[Tab] |
| Menu | :key[↑ ↓] | :key[Enter] | :key[Esc] |
| Dialog | :key[Tab] | :key[Enter] | :key[Esc] |
| List box | :key[↑ ↓ Home End] | :key[Enter] | :key[Esc] |

## Put the mouse away

File a report with only the keyboard. If your screen can’t be used this way, start here.

::: key-steps File a report with the keyboard
1. Tab | Jump past the menu | Skip to content
2. Enter | Follow the skip link | You’re at the form
3. Tab | Get to the title field | Type: Site visit 12
4. Tab | Get to the office list | Choose with the arrows
5. ↓ | Pick an office | Denver
6. Tab | Get to the button | Save report
7. Enter | Save it | “Report saved” is announced
:::

## Make targets big enough

::: numbers
- 24px | The minimum | 24 by 24px, or the same space around it[^target]
- 32px | Our buttons | The height of every button
- 44px | For touch | A comfortable size for main actions on phones
:::

## Adding shortcuts

Shortcuts are extra. Never make one the only way.

::: do
<ShortcutKeys />

Combine a modifier with a key, and list shortcuts where people can find them.
:::
::: dont
<ShortcutKeys single />

Use a single letter that’s always on. It fires by accident for people who use speech.[^chark]
:::

::: info If you do need single keys
Let people turn them off or change them, or have them work only while that part of the page has focus.
:::

## Before you ship

::: checklist Keyboard and gestures checklist
- [ ] The whole task works without a mouse[^kb]
- [ ] Every swipe, drag and pinch has a button
- [ ] Actions fire when you let go, not when you press
- [ ] No shortcut uses a single letter alone
- [ ] Targets are 24 by 24px or more
- [ ] Nothing appears on hover only
:::

## Sources

::: related aside
- [Focus](/guidelines/focus)
- [Accessibility](/accessibility)
- [Terminal UI guidance](/tui-guidance)
- [Buttons](/components/buttons) {foundations/component-button}: Types, sizes and states.
:::

[^kb]: W3C, WCAG 2.2, "Understanding 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard
  {accessed 2026-12-29}
[^chark]: W3C, WCAG 2.2, "Understanding 2.1.4: Character Key Shortcuts".
  https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts
  {accessed 2026-12-29}
[^gest]: W3C, WCAG 2.2, "Understanding 2.5.1: Pointer Gestures".
  https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures
  {accessed 2026-12-29}
[^drag]: W3C, WCAG 2.2, "Understanding 2.5.7: Dragging Movements".
  https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
  {accessed 2026-12-29}
[^target]: W3C, WCAG 2.2, "Understanding 2.5.8: Target Size (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
  {accessed 2026-12-29}
[^motion]: W3C, WCAG 2.2, "Understanding 2.5.4: Motion Actuation".
  https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation
  {accessed 2026-12-29}
[^apg]: W3C, "ARIA Authoring Practices Guide".
  https://www.w3.org/WAI/ARIA/apg/
  {accessed 2026-12-29}
