::: hero
eyebrow: Pattern · Core
title: Search and filtering
description: Help people find one thing, or make a long list short. And never leave them at a dead end.
spot: patterns/search-filtering
reading-time: auto
:::

::: key-points
- Keep what they searched for on screen
- Say how many there are
- Always offer a way out of “no results”
:::

## Anatomy of search and filters

::: annotated A page with search and filters
<SearchScreen />

1. Search box: Keeps what they typed, so they can change it[^uswds]
2. Filters: With a count, so nobody picks one that leads nowhere
3. How many: Says it in words, above the results
4. What’s on: Each filter can be taken off by itself, or all at once
5. Order: Say what the order is. Let people change it
:::

## Search, filter or sort?

::: cards 3 tiles
### Search {search}
They know its name, or part of it

### Filter {sliders-horizontal}
They know what kind of thing it is

### Sort {arrow-up-down}
They want the newest, biggest or first
:::

## How long is the list?

A place to start. Then watch people use it.

::: tabs How long is the list?
### Under 20
<ListSize size="short" />

**Nothing extra**

- The whole list, on one page
- An order that makes sense
- A total

Don’t add search or filters yet.

### 20 to 200
<ListSize size="medium" />

**Search and one filter**

- A search box above the list
- One or two filters, with counts
- An order people can change

Don’t split it into pages yet.

### Over 200
<ListSize size="long" />

**Search and a few filters**

- A search box above the list
- Three to five filters, with counts
- A total, and what order it’s in
- Pages

Don’t add saved searches yet.

### Thousands
<ListSize size="huge" />

**Search first**

- Search is the first thing they see
- Filters in groups, most used first
- Best match first
- Pages

Most people won’t go past the first page, so make it a good one.
:::

## The search box

::: rows The search box
- {move-horizontal} Make it wide | Room for at least 27 characters, and wider if you can[^uswds]
- {square-mouse-pointer} Give it a button | With the word “Search”, even if only screen readers hear it[^uswds]
- {spell-check} Forgive typing | Typos, plurals and other words for the same thing
- {history} Offer what they searched before | Never on a shared computer
:::

## Good filters

::: swaps words Do this
- “Disposition code” | “Status”
- A dropdown inside a dropdown | Checkboxes, all in view
- 30 choices in a row | The 5 most used, then “Show all 30”
- A filter that finds nothing | “Closed (0)”, turned off
- Filters that vanish on “Back” | Filters kept in the page’s address
:::

## When should the list change?

Both are fine. Pick by how people choose.[^filter]

::: cards 2 fit
### Right away | accent: Most lists
<ExampleCard :ticks="[[true, 'Open', 3], [false, 'Closed', 12]]" note="3 permits" />

People look around, one filter at a time. Your list is fast

### When they press a button | accent: Slow or small
<ExampleCard :ticks="[[true, 'Open', 3], [true, 'On hold', 1]]" :actions="['Show 4 permits']" />

People pick several at once, the list is slow, or the screen is small
:::

::: info Keep their place
Don’t jump to the top while they’re still choosing. Dim the old results until the new ones arrive.[^filter]
:::

## When nothing matches

Say so plainly, then give them a way on. No jokes.[^none]

::: do
<NoMatches good />

Say what they searched for, and what to try.
:::
::: dont
<NoMatches />

Leave them with nothing to do.
:::

## On a tablet

Filters move into a panel. The button says how many are on.

<SearchOnTablet />

## Make it work for everyone

::: everyone
- {volume-2} Say the new count | “3 permits” is read out when the list changes, without moving the person there[^status]
- {keyboard} Work without a mouse | Tab to each filter, Space to pick it, Enter to search[^keyboard]
- {tag} Name what each × removes | “Remove filter: Open”, not “Close”
- {pointer} Give small targets room | At least 24 by 24 pixels, even the × on a filter[^target]
:::

## Before you ship

::: checklist Search and filtering checklist
- [ ] The search box keeps what they typed
- [ ] The number of results is on screen, and read out
- [ ] Each filter can be taken off by itself
- [ ] “No results” offers a next step
- [ ] “Back” brings back the same list
- [ ] You’ve tried it with typos and with nothing typed
:::

## Sources

::: related aside
- /patterns/data-display
- /patterns/empty-loading-states
- /patterns/navigation
- /guidelines/information-architecture
:::

[^uswds]: U.S. Web Design System, "Search".
  https://designsystem.digital.gov/components/search/
  {accessed 2026-12-30}
[^filter]: Nielsen Norman Group, "User Intent Affects Filter Design".
  https://www.nngroup.com/articles/applying-filters/
  {accessed 2026-12-30}
[^none]: Nielsen Norman Group, "3 Guidelines for Search Engine “No Results” Pages".
  https://www.nngroup.com/articles/search-no-results-serp/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^target]: W3C, "Understanding SC 2.5.8: Target Size (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
  {accessed 2026-12-30}
