::: hero
eyebrow: Foundations
title: Shadows
description: A border does most of the work of separating things. A shadow says how far something floats above the page.
spot: foundations/shadows
reading-time: auto
:::

## Three levels

The bigger the shadow, the closer it is to the person.

```shadow-levels
Small | app-shadow-sm | Cards, panels, secondary buttons
Medium | app-shadow-md | A card under the pointer
Large | app-shadow-lg | Menus, dialogs, drawers, toasts
```

Values are for the light theme. The tokens make shadows stronger in dark mode.

## Do and don't

::: do
<ShadowCard />

Keep the border. The shadow adds depth to an edge people can already see.
:::
::: dont
<ShadowCard borderless />

Let a shadow stand in for the border. The edge fades away on many screens.
:::

## Guidelines

::: cards 3
### Keep the border
A shadow never replaces it.

### Raise only what's clickable
Only raise something on hover if clicking it does something.

### Let the tokens handle dark mode
Shadows are stronger in dark mode, because soft ones disappear.
:::

## Layers

Things that overlap use a named layer, from back to front. Don't make up a `z-index` number.

```layers
Header
Dropdown
Drawer
Dialog
Popover
Toast
Tooltip
```

## Example

```css
.card {
  border: 1px solid var(--app-border);
  box-shadow: var(--app-shadow-sm);
}

.menu {
  box-shadow: var(--app-shadow-lg);
}
```

## Make it work for everyone

::: everyone
- {eye} Expect shadows to vanish | High contrast settings remove them. The border stays[^forced]
- {focus} Don't use a shadow as the focus ring | It goes missing there too. Use an outline[^forced]
- {volume-2} Say what's on top | Screen readers can't see a shadow. Mark a dialog as a dialog[^name]
- {circle-pause} Hold still when asked | If a card lifts, turn that off for people who want less motion[^anim]
:::

## Sources

::: related aside
- [Colors](/colors)
- [Spacing](/spacing)
- [Cards](/components/cards) {foundations/components}: Group related content and actions.
- [Design tokens](app:/tokens) {foundations/tokens}: Create and manage tokens.
:::

[^forced]: MDN, "forced-colors".
  https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors
  {accessed 2026-12-30}
[^name]: W3C, "Understanding SC 4.1.2: Name, Role, Value".
  https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
  {accessed 2026-12-30}
[^anim]: W3C, "Understanding SC 2.3.3: Animation from Interactions".
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
  {accessed 2026-12-30}
