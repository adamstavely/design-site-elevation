::: hero
eyebrow: Human-centered design
title: Measuring success
description: Decide what “better” means before you start. Then check if it happened.
spot: hcd/measuring-success
reading-time: auto
:::

::: key-points
- Write the goal down first
- Get a “before” number
- Ask people why, not only how many
:::

## Four questions to ask

One number can fool you. Ask all four.

::: cards 2 heads figures
### Can they do it? {circle-check} | accent: Success
**8 of 10**

finished on their own

### How long does it take? {timer} | accent: Time
**4 min**

for half the people. The slowest took 19

### Where do they get stuck? {circle-alert} | accent: Errors
**1 in 3**

went back to fix their address

### How did it feel? {smile} | accent: Feeling
**“Easy”**

said 7 out of 10, right after finishing
:::

::: info These numbers are made up
They show the layout. Yours will be different.
:::

## From a goal to a number

Google’s researchers go in this order: the goal, then what you’d see, then what to count.[^heart]

::: flow From a goal to a number
1. Goal | People can renew without calling us
2. Sign | They get to the last page by themselves
3. *Number* | Finished ÷ started
4. Target | From 62% to 80% by June
:::

## Anatomy of a report people read

::: annotated A one-page report about renewing a permit
<SuccessReport />

1. The question, as the title: Not “Q2 metrics”
2. Now, before and the target: A number alone says nothing
3. The headline says what happened: And the chart shows when it changed
4. One real voice: Numbers say what. People say why
:::

## Good numbers, and nice-looking ones

::: swaps words Count
- Page views | People who finished what they came for
- Time on page. Were they interested, or lost? | Time to finish one task
- Number of features shipped | Calls to the help desk about that task
- “Users love it” | 7 out of 10 said it was easy, and here’s why the rest didn’t
:::

## When to measure

::: rows When to measure
- {flag} Before you change anything | Without a “before”, you can’t show an “after”
- {flask-conical} While you design | Watch 5 people try it. It’s not a statistic, but you’ll see why
- {rocket} Two weeks after launch | Give people time to get used to it
- {repeat} Every few months | Things get worse quietly
:::

## Ask how it felt

Right after they finish, while they remember. One question, and a box for why.

<EaseQuestion />

::: warning Federal agency? Check before you survey
Asking 10 or more people the same questions can need approval first.[^pra] Talk to your Paperwork Reduction Act contact.
:::

## Be fair with numbers

::: do
<ExampleCard title="4 of 5 people finished" text="A small test. It shows problems, not percentages." wide />

Say how many people, and how sure you are.
:::
::: dont
<ExampleCard title="80% success!" text="Based on: 5 people" wide />

Turn five people into a percentage.
:::

## Count people, don’t follow them

::: cards 3 tiles
### Collect less {eye-off}
You need “finished”, not who finished

### Hide small groups {users}
A group of 3 can point to one person

### Say what you count {message-square-text}
In plain words, where they can find it
:::

## Make it work for everyone

::: everyone
- {users} Break it down | An average can hide that nobody using a screen reader finished
- {tag} Give rating scales words | “Very hard” to “Very easy”, not only 1 to 5[^labels]
- {table} Put the numbers in a table, too | So people who can’t see the chart get the same facts[^info]
- {palette} Don’t rely on color | Say “below target”, not only red[^color]
:::

## Before you ship

::: checklist Measuring checklist
- [ ] You wrote down the goal before you started
- [ ] There’s a “before” number
- [ ] It measures people, not your team’s output
- [ ] You know who’s missing from the numbers
- [ ] Someone will look at it next month
- [ ] You’ve said what you’ll do if it goes down
:::

## Sources

::: related aside
- [Usability testing](app:/getting-started/foundations/usability) {research/user-studies}: Watch people try it, and see where they get stuck.
- /hcd/research-methods
- /data-viz/dashboard-patterns
- /data-viz/charts
:::

[^heart]: Google Research, "Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications".
  https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/
  {accessed 2026-12-30}
[^pra]: Code of Federal Regulations, "5 CFR 1320.3, Definitions".
  https://www.ecfr.gov/current/title-5/chapter-III/subchapter-B/part-1320/section-1320.3
  {accessed 2026-12-30}
[^labels]: W3C, "Understanding SC 3.3.2: Labels or Instructions".
  https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
  {accessed 2026-12-30}
[^info]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
