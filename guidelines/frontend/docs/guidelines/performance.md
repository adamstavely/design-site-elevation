::: hero
eyebrow: Guideline
title: Speed and loading
description: A page can be fast, or feel fast. Aim for both.
spot: guidelines/performance
reading-time: auto
:::

::: key-points
- Show something within a second
- Never let the page jump
- Test it on a slow connection
:::

## How long is the wait?

People’s patience has three limits: 0.1, 1 and 10 seconds.[^limits]

::: story times How long is the wait?
### 0.1 seconds | Feels instant
<WaitStep kind="instant" />

Nothing. Just do it

### 1 second | They notice, but keep their train of thought
<WaitStep kind="second" />

Dim the button, or do nothing

### Up to 10 seconds | Their mind starts to wander
<WaitStep kind="ten" />

A gray outline of the page, or a spinner[^skeleton]

### More than 10 seconds | They go and do something else
<WaitStep kind="long" />

How far along it is, and a way to stop
:::

## Three numbers to watch

Google’s measures of how a page feels. Aim to hit them for 3 out of 4 visits.[^vitals]

::: numbers
- 2.5 s | The main thing shows up | Or sooner. Called LCP
- 0.2 s | It answers a tap | Or sooner. Called INP
- 0.1 | Nothing jumps | Or less. Called CLS
:::

## Anatomy of a loading page

::: annotated A list of permits while it loads
<LoadingPage />

1. The page is already there: Titles and menus don’t wait for the data
2. It says what’s coming: In words, not only a spinner
3. Shapes like the real thing: Same size and place, so nothing jumps[^skeleton]
:::

## Keep things still

::: do
<PageJump />

Save a space for the picture before it arrives.
:::
::: dont
<PageJump moved />

Let it push the button away as they reach for it.
:::

## What makes a page slow

Start at the top. The first few usually matter most.

| Usual suspect | Do this |
| --- | --- |
| Big pictures | Send the size you show. Use a newer format, like WebP |
| Too much code | Load only what this page needs |
| Fonts | Two or three weights. Show the words before the font arrives |
| Other people’s code | Chat, maps, tracking. Ask if it’s worth the wait |
| Loading 5,000 rows | Load 50. Get more when they ask |

## Make it feel faster

::: cards 3 tiles
### Show it before it’s saved {zap}
Add the comment right away. Take it back if it fails

### Load the top first {arrow-down-to-line}
The rest can arrive while they read

### Get ready early {fast-forward}
Fetch the next page when they’re about to need it
:::

## Try it the slow way

Your computer is faster than theirs.

::: rows Try it the slow way
- {wifi} Slow down your connection | Every browser’s developer tools can do it
- {laptop} Use an old laptop | Or borrow one from the front desk
- {map-pin} Try it where they are | In the field, on a tablet, with one bar
- {chart-column} Watch real visits | A test on your desk is only a guess
:::

## Make it work for everyone

::: everyone
- {volume-2} Say it’s loading, and say when it’s done | “Loading permits”, then “16 permits”. Don’t read out every percent[^status]
- {circle-pause} Calm the movement | Swap a shimmer for a still shape if someone asked for less motion[^motion]
- {timer} Don’t rush people | A slow page plus a time limit is unfair[^timing]
- {wifi} Slow connections are normal | Old devices and weak signals are part of access, too
:::

## Before you ship

::: checklist Speed checklist
- [ ] The main thing shows within 2.5 seconds
- [ ] Nothing jumps while it loads
- [ ] Waits over 10 seconds show how far along they are
- [ ] You’ve tried it on a slow connection
- [ ] There’s a message for when it never loads
- [ ] Someone looks at the numbers every month
:::

## Sources

::: related aside
- /patterns/empty-loading-states
- /patterns/ai-thinking-states
- /guidelines/multimedia-animation
- /hcd/measuring-success
:::

[^limits]: Nielsen Norman Group, "Response Times: The 3 Important Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-30}
[^skeleton]: Nielsen Norman Group, "Skeleton Screens 101".
  https://www.nngroup.com/articles/skeleton-screens/
  {accessed 2026-12-30}
[^vitals]: web.dev, "Web Vitals".
  https://web.dev/articles/vitals
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^motion]: W3C, "Understanding SC 2.3.3: Animation from Interactions".
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
