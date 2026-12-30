::: hero
eyebrow: Guideline · Interaction
title: Time limits
description: Give people enough time, warn them before it runs out, and write dates and times nobody can misread.
spot: guidelines/time
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- Avoid time limits. If you need one, let people extend it
- Warn people before time runs out, and save their work
- Always show the time zone
:::

## Anatomy of a card’s dates and times

Four kinds of time, each written for its job.

::: annotated A site visit card
<TimeCard />

1. When it happens: Day, date, range and zone
2. When it’s due: An exact moment, not “in 3 days”
3. What just happened: Relative, for the last day only
4. How long it takes: Rounded, and honest
:::

## Write dates and times one way

| For | Write | Not |
| --- | --- | --- |
| A date | April 28, 2026 | 4/28/26 |
| A time | 3:00 PM ET | 15:00 |
| A range | 9:00 AM to 5:00 PM ET | 9-5 |
| A deadline | Due Friday, May 1, at 5:00 PM ET | Due in 3 days |
| Something recent | 5 minutes ago | A few moments ago |
| A length of time | About 10 minutes | 600 seconds |

## Recent or exact?

::: do
<ExampleLines :lines="['Saved 5 minutes ago', 'Saved April 28, 2026']" />

Use “ago” for the last day, with the exact time within reach. Use the date after that.
:::
::: dont
<ExampleLines :lines="['Saved 47 days ago', 'Closes at 5']" />

Make people count back, or guess the time zone.
:::

```html
<time datetime="2026-04-28T15:00-04:00">April 28, 2026, 3:00 PM ET</time>
```

## When time runs out

A 30-minute sign-in, as an example.

::: annotated A sign-in that runs out
<SignInTimeout />

1. Any activity starts it again: Typing counts, not just clicks
2. The warning: At least 20 seconds, with one button to continue[^timing]
3. Signed out: The draft is kept, and people return to the same place
4. Read aloud: The warning takes focus, so screen readers say it
:::

## Pick one of three

Any time limit people didn’t set needs at least one of these.[^timing]

::: cards 3 tiles
### Turn it off {timer-off}
A setting, before the clock starts.

### Make it longer {clock}
Up to at least ten times the default.

### Extend it {rotate-ccw}
A warning, 20 seconds or more, one simple action, at least ten times.
:::

::: info Three exceptions
Live events such as an auction, limits the task can’t work without, and limits over 20 hours.
:::

## Make it work for everyone

::: everyone
- {volume-2} Don’t read out every second | Say how long is left when the warning opens, and once near the end[^status]
- {eye} Put words beside a shrinking bar | “4 minutes left.” A shape alone doesn’t tell everyone[^nontx]
- {keyboard} Make it easy to stay | One button, reached first, that works with Enter[^timing2]
- {timer} Allow for slower typing | People who use a switch or their voice need longer for every step
:::

## Before you ship

::: checklist Time limits checklist
- [ ] Every time limit can be turned off, lengthened or extended
- [ ] The warning comes at least 20 seconds before
- [ ] Work is saved before anyone is signed out[^tout]
- [ ] The warning works by keyboard and is read aloud
- [ ] Every time has a time zone
- [ ] Moving or updating content can be paused[^pause]
:::

## Sources

::: related aside
- [Error handling](/patterns/error-handling) {patterns/error-handling}: Help people recover.
- [Voice and tone](/voice-and-tone)
- [Keyboard and gestures](/guidelines/keyboard-gestures)
- [Accessibility](/accessibility)
:::

[^timing]: W3C, WCAG 2.2, "Understanding 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable
  {accessed 2026-12-29}
[^tout]: W3C, WCAG 2.2, "Understanding 2.2.6: Timeouts".
  https://www.w3.org/WAI/WCAG22/Understanding/timeouts
  {accessed 2026-12-29}
[^pause]: W3C, WCAG 2.2, "Understanding 2.2.2: Pause, Stop, Hide".
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
  {accessed 2026-12-29}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^nontx]: W3C, "Understanding SC 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^timing2]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
