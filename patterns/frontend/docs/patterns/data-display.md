::: hero
eyebrow: Pattern · Core
title: Data display patterns
description: Start with what people do with the data. Then build the table, list or card, piece by piece.
spot: tools/table-generator
reading-time: auto
:::

::: key-points
- Ask what people do next with the data
- Put the name first, and make it the link
- Say the status in words
:::

## Five things people do with data

The first four are what people mostly do with tables.[^tasks]

::: story Five things people do with data
### Find one
<PermitTask kind="find" />

Search, filters, and the name first.

:badge[accent: List or table]

### Compare
<PermitTask kind="compare" />

Numbers lined up on the right. Sorting.

:badge[accent: Table]

### Look closer, or change one
<PermitTask kind="change" />

Open it beside the list, so they keep their place.

:badge[accent: Table, with a side panel]

### Do something to several
<PermitTask kind="several" />

Checkboxes, and a button that counts.

:badge[accent: Table]

### Look around
<PermitTask kind="browse" />

A picture and a title, for things that differ.[^cards]

:badge[accent: Cards]
:::

## Anatomy of a table

For comparing things.

::: annotated A table of permits
<TableAnatomy />

1. A title: Says what’s in it
2. Search: For when there are more rows than fit
3. Sorting: An arrow shows which column, and which way
4. Numbers: Lined up on the right, so they’re easy to compare
5. Status: A word with the color[^color]
6. Where you are: How many there are, and how to see more
:::

## Anatomy of a list

For finding one thing and opening it.

::: annotated One row of a list
<ListAnatomy />

1. Name: The link. The only bold thing in the row
2. Details: Two at most, in the same order every time
3. Status: In the same place on every row
:::

## Anatomy of a card

For looking around.

::: annotated A card
<CardAnatomy />

1. Picture: Only if it tells people something
2. Title: The link. One link for each card
3. One line: Enough to decide whether to open it
:::

## On a phone

::: do
<PhoneTable />

Let the table scroll inside its own box.[^reflow]
:::
::: dont
<PhoneTable shrunk />

Shrink the text until it all fits.
:::

## When there’s nothing to show

::: cards 3 fit
### Empty
<EmptyRows kind="empty" />

Say what goes here, and how to start

### Loading
<EmptyRows kind="loading" />

Gray lines in the shape of the rows

### Problem
<EmptyRows kind="problem" />

Say what’s safe, and offer another go
:::

## The code

Mark headings as headings, so screen readers can say which column they’re in.[^tables]

```html
<table>
  <caption>Permits waiting</caption>
  <tr><th scope="col">Name</th> <th scope="col">Due</th></tr>
  <tr><th scope="row">Main Street café</th> <td>May 4</td></tr>
</table>
```

## Showing a trend, not records?

This page is about records: permits, people, orders. Charts and dashboards have their own guides.

::: rows Guides for charts and dashboards
- {chart-column} [Chart builder](app:/tools/chart-builder) | Make a chart from your own numbers
- {layout-dashboard} [Dashboard patterns](app:/data-viz/dashboard-patterns) | Putting numbers, charts and tables together on one screen
- {table-2} [Table generator](app:/tools/table-generator) | Build a table and copy the code
:::

## Make it work for everyone

::: everyone
- {volume-2} Name the table | A caption says what it is before the first row[^tables]
- {volume-2} Say which way it’s sorted | Put `aria-sort` on the heading, not only an arrow[^name]
- {keyboard} Scroll it without a mouse | People need to be able to Tab to a box that scrolls[^keyboard]
- {hand} Say which row a button is for | “Edit Harbor market”, not ten buttons called “Edit”[^heads]
:::

## Before you ship

::: checklist Data display checklist
- [ ] Every column and list has a clear name
- [ ] Table headings are marked as headings[^tables]
- [ ] Status has a word, not just a color[^color]
- [ ] On phones, only the table scrolls sideways[^reflow]
- [ ] There’s a message for “nothing here yet”
- [ ] Loading and errors have been designed too
:::

## Sources

::: related aside
- [Data visualization](app:/data-viz) {foundations/data-viz}: Charts, maps, tables and dashboards.
- [Dashboard patterns](app:/data-viz/dashboard-patterns) {foundations/dashboard-patterns}: Numbers, charts and tables together on one screen.
- [Sortable data table](app:/patterns/sortable-data-table) {foundations/pattern-code-snippet}: Search, sorting and pages, ready to use.
- [Empty and loading states](/patterns/empty-loading-states) {patterns/empty-loading-states}: What to show before the data arrives.
:::

[^tasks]: Nielsen Norman Group, "Data Tables: Four Major User Tasks".
  https://www.nngroup.com/articles/data-tables/
  {accessed 2026-12-30}
[^cards]: Nielsen Norman Group, "Cards: UI-Component Definition".
  https://www.nngroup.com/articles/cards-component/
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^reflow]: W3C, "Understanding SC 1.4.10: Reflow".
  https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  {accessed 2026-12-30}
[^tables]: W3C, "Tables Tutorial".
  https://www.w3.org/WAI/tutorials/tables/
  {accessed 2026-12-30}
[^name]: W3C, "Understanding SC 4.1.2: Name, Role, Value".
  https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^heads]: W3C, "Understanding SC 2.4.6: Headings and Labels".
  https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html
  {accessed 2026-12-30}
