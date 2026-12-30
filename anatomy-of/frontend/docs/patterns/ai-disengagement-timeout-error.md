::: hero
eyebrow: Pattern · AI
title: AI timeouts and disengagement
description: Two things break a chat: the AI takes too long, or the person leaves. Plan for both.
spot: patterns/ai-disengagement-timeout-error
reading-time: auto
:::

::: key-points
- Keep whatever’s been done
- Always give a way on
- Say where things will be when they get back
:::

## Who stopped?

That decides what to do next.

::: cards 2 heads checks
### The AI did {hourglass}
<ExampleCard wide title="This took too long, so we stopped it" :actions="['Try again', 'Make it shorter']" />

- Say what happened
- Keep what it got done
- Offer an easier way

### The person did {door-open}
<ExampleCard wide :status="['loader-circle', 'Checking 40 forms', 'strong']" text="You can leave. We’ll put the report in Recent." />

- Keep going, if it’s safe
- Say where the answer will be
- Wait, if you need them
:::

## The clock

What people see as a request runs long. Set your own times.

::: story when What people see as a request runs long
### 10 seconds | Say how long
<ExampleCard wide :status="['loader-circle', 'Checking 40 forms', 'strong']" text="Usually about a minute" />

People start to drift about now.[^times]

### 1 minute | Offer to carry on without them
<ExampleCard wide :status="['loader-circle', 'Still checking', 'strong']" :actions="['Tell me when it’s done', 'Stop']" />

They’ve got other things to do.

### The limit | Stop, and say so
<ExampleCard wide title="This took too long, so we stopped it" text="We kept the 28 forms we’d checked." :actions="['Check the other 12']" />

Try once more by yourself first, if it’s safe to.

### They leave | Keep it for them
<ExampleCard wide :status="['loader-circle', 'Checking 40 forms', 'strong']" text="You can leave. We’ll put the report in Recent." />

Or wait, if you need their answer.

### They’re back | Say what happened
<ExampleCard wide :status="['circle-check', 'Your report is ready', 'success']" text="It finished at 3:40, while you were away." :actions="['Read it']" />

Start with the answer, not an apology.
:::

## Anatomy of an answer that ran out of time

::: annotated An answer that ran out of time
<TimedOutAnswer />

1. Keep the half answer: And mark it, so nobody thinks it’s whole
2. Say what happened: In plain words, with the reason if you know it[^nerr]
3. Two ways on: Carry on, or start again
4. Their question: Still in the box, ready to change
:::

## What to say when it runs out of time

::: swaps words
- “Request timed out (504)” | “This took too long, so we stopped it”[^nerr]
- “Session expired” | “You’ve been signed out. Your chat is saved”
- “An error occurred” | “We kept the 28 forms we’d checked”
- An answer it made up | “I couldn’t find that”
:::

## When the person leaves

| If it’s | Do this | Then |
| --- | --- | --- |
| Reading or checking | Keep going | Show the answer when they’re back |
| Waiting for their answer | Stop and wait | Ask again, where they left off |
| About to send or pay | Stop and wait | Never do it while they’re away |
| Going to take hours | Keep going | Send them a message when it’s done |

## Before they’re signed out

Give at least 20 seconds to say “I’m still here”.[^timing]

::: beside
<ExampleCard wide title="Still there?" text="We’ll sign you out in 2 minutes. Your chat is saved." :actions="['Stay signed in', 'Sign out']" />

**Warn, then keep it safe**

- Say how long is left
- One press to stay[^timing]
- Keep the chat, so nothing’s lost[^timeouts]
:::

## Make it work for everyone

::: everyone
- {volume-2} Say that it stopped | “Stopped. 28 forms checked.” Silence sounds like it’s still working[^status]
- {timer} Don’t mistake slow for gone | Someone may still be typing, or using a switch or their voice[^timing]
- {focus} Move to the warning, then back again | When they press “I’m still here”, they’re where they left off[^order]
- {bell} Tell them in more than one way | A sound alone, or a color alone, leaves people out[^color]
:::

## Before you ship

::: checklist Timeout checklist
- [ ] Every request has a time limit
- [ ] A half-finished answer is kept, and marked
- [ ] Their question is still in the box
- [ ] Leaving doesn’t lose anything
- [ ] They’re warned before they’re signed out[^timing]
- [ ] It never makes up an answer to fill the gap
:::

## Sources

::: related aside
- [Fallback and error states](/ai/fallback-error-states) {ai/fallback-error-states}: What to do when the AI can’t answer.
- /patterns/ai-thinking-states
- /patterns/error-handling
- /patterns/notifications
:::

[^times]: Nielsen Norman Group, "Response Times: The 3 Important Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-30}
[^nerr]: Nielsen Norman Group, "Error-Message Guidelines".
  https://www.nngroup.com/articles/error-message-guidelines/
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
[^timeouts]: W3C, "Understanding SC 2.2.6: Timeouts".
  https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^order]: W3C, "Understanding SC 2.4.3: Focus Order".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
