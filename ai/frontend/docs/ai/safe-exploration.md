::: hero
eyebrow: AI guideline · Trust and recovery
title: Safe exploration
description: People learn AI by trying things. Let them, without anything being sent, lost or changed for real.
spot: ai/safe-exploration
reading-time: auto
:::

::: key-points
- Trying is free. Only sending is real
- Keep the original, always
- Undo beats “Are you sure?”
:::

## Anatomy of a safe try

::: annotated A safe try
<RenamePreview />

1. Where they stand: Says plainly that it isn’t real yet
2. Before and after: Side by side, with real names
3. Leave some out: Untick anything that looks wrong
4. An exact button: The number matches what they ticked
5. A way back: Undo stays until they’ve had time to see it
:::

## Five safety nets

From lightest to strongest. Use the lightest one that’s enough.

::: rows Safety nets
- {eye} Preview | See it before it happens | Anything that changes several things
- {file-pen} Draft | It exists, but nobody else can see it | Writing, forms, plans
- {undo-2} Undo | It happened. One click puts it back | Edits, moves, renames
- {history} Versions | Go back to how it was on Tuesday | Long work, shared files
- {flask-conical} Practice space | Made-up data. Nothing leaves | Training, and risky tools
:::

## How easily can it be put back?

That question tells you which safety net to use.[^prev]

| Action | To put back | So |
| --- | --- | --- |
| Reading or searching | :badge[success: No need] | Just do it |
| Making a draft | :badge[success: Easy] | Keep it private until they share it |
| Changing one thing | :badge[accent: Easy] | Do it, and offer undo |
| Changing many things | :badge[warning: A pain] | Preview first, then undo |
| Sending, paying, deleting | :badge[danger: Can’t be] | Show it all, and ask every time |

## Undo beats “Are you sure?”

People need a clearly marked way out when they’ve made a mistake.[^nheur]

::: do
<ExampleCard toast="Meeting moved to 3:00" :actions="['Undo']" />

Do it, say so, and let them take it back.
:::
::: dont
<ExampleCard title="Are you sure?" text="This will move the meeting." :actions="['Yes', 'No']" />

Stop them every time for something small.
:::

## Keep every try

A second try shouldn’t cost them the first.

::: cards 2
### Flip between tries
<KeepTries />

“Try again” adds one. It never replaces

### Yours next to the AI’s
<KeepTries compare />

Their words stay until they choose
:::

## Practice must look like practice

::: do
<ExampleCard band="Practice. Nothing gets sent" text="To: Alex Example" :actions="['Send (practice)']" />

Put a band across the top, on every screen.
:::
::: dont
<ExampleCard text="To: Alex Example" :actions="['Send']" note="Test mode" />

Show the same screen as the real one, with a small note.
:::

## A first try that can’t go wrong

People work out what AI can do by using it.[^pmm]

::: rows A first try
1. Start with an example | Made-up data, already filled in
2. Say it’s practice | On screen the whole time, not once at the start
3. Let it go wrong | Show a bad answer and how to fix it
4. Then use the real thing | One click, and it says that it’s real now
:::

## Make it work for everyone

::: everyone
- {volume-2} Say it’s practice in the page title | Screen readers say the title first, so people know before they start[^title]
- {palette} Label “Before” and “After” in words | Two colors side by side aren’t enough[^color]
- {volume-2} Say what changed | “2 rows changed”, not only a highlight[^status]
- {timer} Keep Undo somewhere after the message goes | Some people need longer to find it[^timing]
:::

## Before you ship

::: checklist Safe exploration checklist
- [ ] It’s clear what’s real and what isn’t
- [ ] Original work is never overwritten
- [ ] Undo works by keyboard, and doesn’t vanish too soon
- [ ] Big changes show a preview
- [ ] Final steps ask every time
- [ ] There’s a practice example to start with
:::

## Sources

::: related aside
- /ai/designing-for-agentic-experiences
- /ai/fallback-error-states
- [Agent-oriented onboarding](/patterns/agent-oriented-onboarding) {patterns/agent-oriented-onboarding}: Introduce people to an agent.
- [Forms](/components/forms) {foundations/component-composition}: Fields, labels and errors.
:::

[^prev]: W3C, WCAG 2.2, "Understanding 3.3.4: Error Prevention (Legal, Financial, Data)".
  https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data
  {accessed 2026-12-29}
[^nheur]: Nielsen Norman Group, "10 Usability Heuristics for User Interface Design".
  https://www.nngroup.com/articles/ten-usability-heuristics/
  {accessed 2026-12-29}
[^pmm]: Google, People + AI Guidebook, "Mental Models".
  https://pair.withgoogle.com/chapter/mental-models/
  {accessed 2026-12-29}
[^title]: W3C, "Understanding SC 2.4.2: Page Titled".
  https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
