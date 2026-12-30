::: hero
eyebrow: AI guideline · Trust and recovery
title: Fallback and error states
description: AI will be slow, wrong or missing some days. Keep people’s work safe, say what happened and give them another way.
spot: ai/fallback-error-states
reading-time: auto
:::

::: key-points
- Never fill a gap with a made-up answer
- Keep what they typed
- There’s always a way without AI
:::

## Anatomy of a good failure

::: annotated A good failure
<GoodFailure />

1. Their question: Still there, ready to send again
2. What happened: Plain words. No code, no “Oops”[^nerr]
3. What’s safe: Before they start to worry
4. Two ways on: Try again, or do it without AI
5. A person: With the question passed along, so they don’t start over
:::

## Four ways it goes wrong

Mistakes come from different places.[^per] Each needs its own words and its own button.

::: cards 2 beside
### The service failed {cloud-off}
<ExampleCard text="“The service is busy. Your question is saved.”" :actions="['Try again']" />

It’s our problem. Trying again may work

### It couldn’t answer {circle-help}
<ExampleCard text="“I couldn’t find that in the 3 reports.”" :actions="['Ask another way']" />

Trying again won’t help. A better question will

### It won’t answer {ban}
<ExampleCard text="“I can’t give legal advice.”" :actions="['Go to legal help']" />

It’s on purpose. Say who can help

### It answered, but it’s wrong {triangle-alert}
<ExampleCard text="“This fee looks out of date.”" :actions="['Fix it or report it']" />

The hardest one. Only people can spot it
:::

## Try again, once

Then hand it over to the person.

::: rows Trying again
1. It fails | Keep the question and any answer so far
2. Try once more, quietly | Never for sending or paying: it might happen twice
3. Still failing? Say so | Stop trying, and show the message
4. Let them choose | Try again, another way, or a person
:::

## When it’s slow

Don’t leave people guessing.[^nresp]

| After | Show | Let people |
| --- | --- | --- |
| 1 second | “Working on it” | Stop |
| 10 seconds | “Still reading. This one’s long” | Stop, or leave and come back |
| Your time limit | “This is taking too long” | Try again, or use the usual way |

## Make it work for everyone

::: everyone
- {volume-2} Read out the problem once | Not after every quiet try[^status2]
- {focus} Leave people where they were | Their question is still there, ready to change
- {palette} Use words and an icon, not only red | “I couldn’t open that file” tells everyone. A red line doesn’t[^color]
- {phone} Offer more than one way to reach a person | A phone number alone leaves some people out. Add chat or email
:::

## Before you ship

::: checklist Fallback and error states checklist
- [ ] Their question is still there after a failure
- [ ] “Couldn’t answer” and “broke” look different
- [ ] There’s a way without AI
- [ ] A person can be reached, with the question passed on
- [ ] Errors reach screen readers[^status]
- [ ] You’ve tried it with the AI switched off
:::

## Sources

::: related aside
- [AI timeouts and disengagement](/patterns/ai-disengagement-timeout-error) {patterns/ai-disengagement-timeout-error}: When AI stops answering.
- [Error handling](/patterns/error-handling) {patterns/error-handling}: Errors across the site.
- [Empty and loading states](/patterns/empty-loading-states) {patterns/empty-loading-states}: What to show before there’s anything to show.
- /ai/content-microcopy
:::

[^nerr]: Nielsen Norman Group, "Error-Message Guidelines".
  https://www.nngroup.com/articles/error-message-guidelines/
  {accessed 2026-12-29}
[^per]: Google, People + AI Guidebook, "Errors + Graceful Failure".
  https://pair.withgoogle.com/chapter/errors-failing/
  {accessed 2026-12-29}
[^nresp]: Nielsen Norman Group, "Response Time Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-29}
[^status]: W3C, WCAG 2.2, "Understanding 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages
  {accessed 2026-12-29}
[^status2]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
