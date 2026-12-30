::: hero
eyebrow: Pattern · Core
title: Navigation patterns
description: Every page should answer three questions: where am I, what’s here, and how do I get back?
spot: patterns/pattern-navigation-overview
reading-time: auto
:::

::: key-points
- One place for the main parts of the site
- One place for the pages in this part
- One trail back up
:::

## Anatomy of a page people can’t get lost on

::: annotated A page with every menu
<NavAnatomy />

1. Skip link: First in the page. Shows when someone presses Tab[^bypass]
2. Top menu: The main parts. Same order on every page[^cons]
3. Side menu: The pages in this part
4. Breadcrumbs: The way back up
5. Page title: Same words as the link they chose
:::

## What each menu is for

Most sites need more than one.

### Side menu

What’s here? Every page in this part of the site, always in view.

::: beside
<MenuKind kind="side" />

- Use it for more than about seven pages
- Put the most used pages first
- Group long lists under short headings
- Add an icon only next to a word
:::

### Top menu

Where can I go? The main parts, on every page.

::: beside
<MenuKind kind="top" />

- Stop at seven
- Use one or two words for each
- Keep the same order everywhere[^cons]
:::

### Breadcrumbs

How do I get back? A trail up through the site.

::: beside
<MenuKind kind="crumbs" />

- Use them three or more levels deep
- Match the page titles
- Put them above the title
:::

## Keep it in view if you can

In a test with 179 people, hidden menus were used less and made tasks slower.[^burger]

::: numbers
- 48% | Used a visible menu | On a computer
- 27% | Used a hidden one | On a computer
- 39% | Slower, at least | With a hidden menu, on a computer
:::

## “You are here”

Mark the current page in every menu. Color alone isn’t enough.[^color]

::: do
<CurrentPage />

Use weight and a shape as well as color.
:::
::: dont
<CurrentPage color-only />

Change only the color.
:::

## Every state, easy to see

<MenuStates />

## Breadcrumbs show the map, not the trip

They show where the page lives, even if someone came from search.[^crumbs]

::: swaps words Do this
- Search results › Food trucks | Home › Permits › Food trucks
- A link to the page they’re on | Plain text for the current page[^crumbs]
- “Apply for a mobile food vending permit” | “Food trucks”, the same as the menu
:::

## The code

```html
<a class="skip-link" href="#main">Skip to main content</a>

<nav aria-label="Main">…</nav>
<nav aria-label="Permits">…</nav>
<nav aria-label="Breadcrumb">…</nav>

<main id="main">…</main>
```

## Make it work for everyone

::: everyone
- {volume-2} Name every menu | “Main” and “Breadcrumb”, so people can tell them apart by ear
- {volume-2} Say which page they’re on | Put `aria-current="page"` on its link, not only bold text[^name]
- {hand} Open menus with a press | If a menu only opens on hover, some people never see it[^keyboard]
- {zoom-in} Zoom in to 400% | The menu can fold behind a button. Every link should still be there[^reflow]
:::

Links use Tab. They don’t need arrow keys.

::: facts
- :key[Tab] | Moves to the next link
- :key[Shift Tab] | Moves back
- :key[Enter] | Opens the link
- :key[Esc] | Closes an open menu, and goes back to its button
:::

## Before you ship

::: checklist Navigation checklist
- [ ] The current page is marked with more than color[^color]
- [ ] The menu order is the same on every page[^cons]
- [ ] A “Skip to main content” link comes first[^bypass]
- [ ] Every menu has a name, like “Main” or “Breadcrumb”
- [ ] It works with only a keyboard
- [ ] The menu button says if it’s open[^disc]
:::

## Sources

::: related aside
- [Responsive navigation](app:/patterns/responsive-navigation) {foundations/pattern-code-snippet}: A bar that folds into a menu button on small screens.
- /guidelines/content-organization-navigation
- /guidelines/information-architecture
- /patterns/layout
:::

[^bypass]: W3C, "Understanding SC 2.4.1: Bypass Blocks".
  https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html
  {accessed 2026-12-30}
[^cons]: W3C, "Understanding SC 3.2.3: Consistent Navigation".
  https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html
  {accessed 2026-12-30}
[^burger]: Nielsen Norman Group, "Hamburger Menus and Hidden Navigation Hurt UX Metrics".
  https://www.nngroup.com/articles/hamburger-menus/
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^crumbs]: Nielsen Norman Group, "Breadcrumbs: 11 Design Guidelines for Desktop and Mobile".
  https://www.nngroup.com/articles/breadcrumbs/
  {accessed 2026-12-30}
[^disc]: W3C, "ARIA Authoring Practices: Disclosure Pattern".
  https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
  {accessed 2026-12-30}
[^name]: W3C, "Understanding SC 4.1.2: Name, Role, Value".
  https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^reflow]: W3C, "Understanding SC 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}
