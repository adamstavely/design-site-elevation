# Dashboard patterns

::: key-points
- Answer eight questions. Each leads to a few patterns
- You don’t have to use all of them
- Your answers affect each other, so go back and check
:::

## Anatomy of a dashboard

::: annotated A dashboard called Permits this month, with a menu to choose an office. 48 permits are waiting, 6 fewer than May. They take 9 days to decide, 2 more than May. A bar chart called Harbor office is slowest shows Harbor at 12 days, Elm at 8 and Main at 6. Under it are a link to see all 48 permits, and the time it was updated.
<DashboardAnatomy />

1. Title: What it covers, and the time it covers
2. Filters: At the top, because they change everything below
3. Key numbers: The few that matter most, each with something to compare it to
4. Charts: One question each. The title gives the answer
5. Way to the details: The full list, for anyone who needs it
6. Last updated: So people know how far to trust it
:::

## Eight questions

Open one to see the patterns that answer it.[^patterns]

<PatternQuestions />

## Patterns that work together

<PatternPairs />

## Easy to get wrong

::: do
<RuleExample name="status-in-words" />

Say it in words, and use color as well.
:::
::: dont
<RuleExample name="status-by-color" />

Leave people to guess what red means.
:::

## Make it work for everyone

::: everyone
- {volume-2} Give each chart a heading | Screen reader users can move from one chart to the next[^info]
- {table} Offer the numbers as a table | Some people can’t read a chart, and some would rather not[^nontext]
- {palette} Don’t show a status by color alone | Put the word “Late” beside the red[^color]
- {hand} Don’t keep details for hover only | Show them on focus too, and let people close them with Escape[^hover]
:::

## Take it with you

All eight groups on one page, to print or use in a workshop.

<PatternCheatsheets />

[^patterns]: Dashboard Design Patterns project, "Dashboard Design Patterns: Patterns".
  https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/patterns.md
  {adapted, accessed 2026-12-30}
[^process]: Dashboard Design Patterns project, "Dashboard Design Patterns: Process and Guidelines".
  https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/processguidelines.md
  {accessed 2026-12-30}
[^info]: W3C, "Understanding 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^nontext]: W3C, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^hover]: W3C, "Understanding 1.4.13: Content on Hover or Focus".
  https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html
  {accessed 2026-12-30}

::: related aside
- [Types of dashboards](/data-viz/types-of-dashboards)
- [Dashboard design process](/data-viz/dashboard-design)
- [Dashboard design tradeoffs](/data-viz/dashboard-tradeoffs)
- [Choosing and designing charts](/data-viz/charts)
:::
