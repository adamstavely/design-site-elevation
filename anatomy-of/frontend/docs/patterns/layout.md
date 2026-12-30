::: hero
eyebrow: Pattern · Core
title: Layout patterns
description: Five ways to arrange a page, and when each one helps.
spot: guidelines/css-grid-layout
reading-time: auto
:::

::: key-points
- Pick the layout from what people are doing
- Keep the same frame on every page
- Design the phone version first
:::

## Anatomy of a page’s frame

Every page shares it. The parts stay put, and only the middle changes.

::: annotated The frame of a page
<PageFrame />

1. Top bar: Search, alerts and account
2. Section menu: Where people are, and what’s nearby
3. Page title: One per page, at the top
4. Main column: The thing they came to do
5. Side column: Helpful, but not needed. Moves below on phones
:::

## Five layouts

::: cards 2 fit wide
### One column
<LayoutKind kind="one" />

Reading, forms and anything done step by step

### Main and side
<LayoutKind kind="side" />

A page with extras, like links or a summary

### List and detail
<LayoutKind kind="split" />

Working through items without losing your place

### Card grid
<LayoutKind kind="cards" />

Browsing things that differ from each other

### Dashboard
<LayoutKind kind="dash" />

Checking a few numbers at once
:::

## How wide?

| Width | Size | Use for |
| --- | --- | --- |
| Text | Up to 80 characters[^visual] | Paragraphs and forms |
| Default | 72rem (1152px) | Most pages |
| Wide | 80rem (1280px) | Tables and dashboards |
| Full | The whole screen | Editors and maps |

## Breakpoints

Start with the phone, then add.

| From | Name | What usually changes |
| --- | --- | --- |
| 0 | Phone | One column. The menu is behind a button |
| 640px | sm | Small cards sit two across |
| 768px | md | More space around the page |
| 1024px | lg | A side column appears |
| 1280px | xl | Wide tables and dashboards get more room |

## Let it breathe

::: do
<GroupedText />

Group with space first. Add a box only if you need one.
:::
::: dont
<GroupedText boxed />

Put boxes inside boxes.
:::

## Make it work for everyone

::: everyone
- {keyboard} Start with a skip link | The first Tab takes people past the menus[^bypass]
- {volume-2} Mark each part of the page | With `header`, `nav` and `main`, screen readers can jump between them[^relations]
- {eye} Don’t let a bar cover things | When a bar stays put, what someone has tabbed to can end up under it[^cover]
- {smartphone} Work both ways round | Don’t lock it upright. Some people’s tablets are fixed to a wheelchair[^orient]
:::

## Before you ship

::: checklist Layout checklist
- [ ] It works at 320px wide, with no sideways scrolling[^reflow]
- [ ] It works zoomed in to 400%[^reflow]
- [ ] Reading order matches what people see[^seq]
- [ ] Lines of text stay under 80 characters[^visual]
- [ ] Every gap comes from the spacing scale
- [ ] You’ve tried it with long words and empty lists
:::

## Sources

::: related aside
- /guidelines/css-grid-layout
- /spacing
- /patterns/navigation
- /patterns/data-display
:::

[^visual]: W3C, "Understanding SC 1.4.8: Visual Presentation".
  https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
  {accessed 2026-12-30}
[^reflow]: W3C, "Understanding SC 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}
[^seq]: W3C, "Understanding SC 1.3.2: Meaningful Sequence".
  https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html
  {accessed 2026-12-30}
[^bypass]: W3C, "Understanding SC 2.4.1: Bypass Blocks".
  https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html
  {accessed 2026-12-30}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^cover]: W3C, "Understanding SC 2.4.11: Focus Not Obscured (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
  {accessed 2026-12-30}
[^orient]: W3C, "Understanding SC 1.3.4: Orientation".
  https://www.w3.org/WAI/WCAG22/Understanding/orientation.html
  {accessed 2026-12-30}
