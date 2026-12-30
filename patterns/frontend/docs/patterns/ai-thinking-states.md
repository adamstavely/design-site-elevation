::: hero
eyebrow: Pattern · AI
title: AI thinking states
description: Four ways to show it’s working. Pick by how long it takes and what you know.
spot: patterns/ai-thinking-states
reading-time: auto
:::

::: key-points
- Short wait, small sign
- Only show a percentage if it’s real
- Never fake progress
:::

## Four ways to show it

::: cards 2 fit
### A sign of life
<AiWorking kind="thinking" />

Up to about 3 seconds

### The steps
<AiWorking kind="steps" />

When it does several things

### Words as they’re written
<AiWorking kind="words" />

When the answer is long

### A real count
<AiWorking kind="count" />

When you can count it[^skel]
:::

## Which one?

| How long, and what you know | Use |
| --- | --- |
| A few seconds | A sign of life |
| Longer, in steps | The steps |
| A long written answer | Words as they’re written |
| A job you can count | A real count[^skel] |
| Minutes, or more | Any of these, plus “Tell me when it’s done” |

## Anatomy of a working answer

::: annotated An answer on its way
<WorkingAnswer />

1. What’s done: It stays on screen, so they can see it moving
2. What’s happening now: One step at a time, in plain words
3. How long: Only if you know
4. Stop, and room to type: They might want to add something
:::

## Showing its reasoning

::: beside
<ReasoningBox />

**Closed at first, and honest**

- Say what it did, not what it “felt”
- Don’t sell it as proof. What an AI says about its reasoning can be wrong[^faith]
- Link to the sources instead
:::

## Four things that make waiting easier

::: cards 2 tiles
### Know it heard you {message-square}
Show their message straight away[^times]

### See it move {list-checks}
A new step, or new words, every few seconds

### Know how long {clock}
“About a minute” beats a mystery[^times]

### Be able to leave {door-open}
Stop, or come back later
:::

## When it’s slower than usual

::: rows When it’s slower than usual
1. Say so | “This one’s taking longer than usual”
2. Say why, if you know | “There are 40 forms to read”
3. Offer a choice | Keep waiting, tell me when it’s done, or stop
4. Know when to give up | Then see [AI timeouts and disengagement](/patterns/ai-disengagement-timeout-error)
:::

## Stop means stop

::: beside
<StoppedAnswer />

**After they press it**

- Stop straight away
- Keep what’s written so far
- Keep their question
- Let them carry on
:::

## Moving things

::: do
<AiWorking kind="checking" />

Keep it small, and stop it when it’s done.
:::
::: dont
<AiWorking kind="magic" />

Fill the screen with something that never stops.
:::

If something moves for more than five seconds beside other content, people need a way to stop it.[^pause]

## Make it work for everyone

::: rows Make it work for everyone
- {volume-2} Read out the start and the end | A screen reader shouldn’t say every word as it lands[^status]
- {circle-pause} Hold still when asked | Use words, with no moving dots[^anim]
- {keyboard} Reach Stop by keyboard | And don’t move focus when the answer comes
- {languages} Use words, not just dots | “Thinking” tells everyone what the dots mean
:::

## Before you ship

::: checklist Thinking state checklist
- [ ] Their message shows up right away[^times]
- [ ] Something shows it’s working within a second[^times]
- [ ] Stop is always there, and keeps what’s done
- [ ] Steps are named in plain words
- [ ] Screen readers hear the start and the end, not every word[^status]
- [ ] It holds still for people who ask for less motion[^anim]
:::

## Sources

::: related aside
- /ai/feedback-observability
- /patterns/ai-disengagement-timeout-error
- [Empty and loading states](/patterns/empty-loading-states) {patterns/empty-loading-states}: What to show before the content arrives.
- /ai/designing-for-agentic-experiences
:::

[^skel]: Nielsen Norman Group, "Skeleton Screens 101".
  https://www.nngroup.com/articles/skeleton-screens/
  {accessed 2026-12-30}
[^faith]: Turpin and others, arXiv, "Language Models Don’t Always Say What They Think".
  https://arxiv.org/abs/2305.04388
  {accessed 2026-12-30}
[^times]: Nielsen Norman Group, "Response Times: The 3 Important Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-30}
[^pause]: W3C, "Understanding SC 2.2.2: Pause, Stop, Hide".
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^anim]: W3C, "Understanding SC 2.3.3: Animation from Interactions".
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
  {accessed 2026-12-30}
