::: hero
eyebrow: Guideline · Structure
title: Content organization and navigation
description: Arrange pages and links so people always know where they are, and what’s next.
spot: guidelines/content-organization-navigation
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- Put the answer first, then the detail
- Give people two ways to reach every page
- Keep menus in the same place and order on every page
:::

## Anatomy of a page people can find their way around

Seven parts, each answering one question.

::: annotated A page with its ways to get around
<PageAnatomy />

1. Main menu: What’s here?
2. Search: Can I go straight there?
3. Breadcrumbs: Where am I?
4. Section menu: What’s nearby?
5. Heading and answer: Is this the right page?
6. On this page: Where’s my part?
7. Help: Who can I ask?
:::

## How big is it?

The right navigation depends on how much there is.

::: tabs Size of the site
### 1 to 5 pages
<SiteMenus size="small" />

**One main menu**

List every page in it, in the order people need them.

- Leave out a section menu, breadcrumbs and search
- Mark the current page in the menu
- Link to the next step at the end of each page

### 6 to 30 pages
<SiteMenus size="medium" />

**A main menu and a section menu**

Group pages into three to seven sections. Show the pages of the current section at the left.

- Add search once people can’t see everything at a glance
- Add breadcrumbs if there’s a third level
- Mark the current page in both menus

### More than 30
<SiteMenus size="large" />

**Both menus, search and breadcrumbs**

People will arrive in the middle, from a search or a link, so every page has to say where it is.

- Put search in the same place on every page
- Show breadcrumbs on every page below the top level
- Add an A to Z index for people who know the name of what they want
:::

## Order the page

Most people scan before they read. Make the scan useful.

::: rows The order of a page
1. Answer | The thing they came for, in the first two sentences.
2. Do | The action, button or steps.
3. Detail | Exceptions, reasons and background.
4. Next | Where to go from here.
:::

## Say where a link goes

A link should make sense read on its own.

::: do
<ExampleLines :lines="['Plan a site visit', 'See who can host']" kind="link" />

Name the place or the action.
:::
::: dont
<ExampleLines :lines="['Click here', 'Read more']" kind="link" />

Repeat a phrase that means nothing out of context.
:::

## What’s required

| Rule | In practice | Level |
| --- | --- | --- |
| More than one way[^multi] | A menu and search, or a menu and an index. Steps in a process are exempt. | AA |
| Consistent order[^consnav] | Menus repeat in the same order on every page. | AA |
| Consistent help[^help] | If help is offered, it’s in the same place each time. | A |
| Skip link[^bypass] | The first stop on the page jumps past the menus. | A |
| Clear headings[^heads] | Each one describes what follows it. | AA |

## Make it work for everyone

::: everyone
- {volume-2} Make headings real headings | Screen reader users move from one to the next[^relations]
- {volume-2} Give each menu a name | “Main”, “Section” or “Breadcrumb”, so people can tell them apart
- {keyboard} Open every menu by keyboard | Enter opens it. Escape closes it and goes back to its button[^keyboard]
- {zoom-in} Zoom in to 400% | Menus can fold behind a button. Nothing should disappear[^reflow]
:::

## Before you ship

::: checklist Content organization and navigation checklist
- [ ] The first two sentences answer the question
- [ ] One h1, and headings in order
- [ ] Two ways to reach the page
- [ ] The current page is marked in the menu, not by color alone
- [ ] A skip link comes first
- [ ] Every link makes sense alone
:::

## Sources

::: related aside
- [Information architecture](/guidelines/information-architecture)
- [Metadata and SEO](/guidelines/metadata-seo)
- [Navigation patterns](app:/patterns/navigation) {patterns/pattern-navigation-overview}: Menus, breadcrumbs and tabs.
- [Writing and content](app:/getting-started/foundations/writing-content) {site/writing-content}: Words people understand the first time.
:::

[^multi]: W3C, WCAG 2.2, "Understanding 2.4.5: Multiple Ways".
  https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways
  {accessed 2026-12-29}
[^consnav]: W3C, WCAG 2.2, "Understanding 3.2.3: Consistent Navigation".
  https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation
  {accessed 2026-12-29}
[^help]: W3C, WCAG 2.2, "Understanding 3.2.6: Consistent Help".
  https://www.w3.org/WAI/WCAG22/Understanding/consistent-help
  {accessed 2026-12-29}
[^bypass]: W3C, WCAG 2.2, "Understanding 2.4.1: Bypass Blocks".
  https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks
  {accessed 2026-12-29}
[^heads]: W3C, WCAG 2.2, "Understanding 2.4.6: Headings and Labels".
  https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels
  {accessed 2026-12-29}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^reflow]: W3C, "Understanding SC 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}
