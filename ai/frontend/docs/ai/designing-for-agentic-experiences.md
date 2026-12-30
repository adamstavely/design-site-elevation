::: hero
eyebrow: AI guideline · Kinds of AI
title: Designing for agentic experiences
description: An agent doesn’t only answer. It plans steps and does them. People need to see the plan, and be able to stop it.
spot: ai/designing-for-agentic-experiences
reading-time: auto
:::

::: key-points
- Show the plan before it starts
- Ask before anything that’s hard to undo
- Stop always works, right away
:::

## Anatomy of a task in progress

::: annotated A task in progress
<TaskInProgress />

1. The goal: In the person’s own words, so they can spot a mix-up
2. Where it is: Done, waiting and still to do
3. The question: What will happen, what it costs, and whether it can be undone
4. Stop: Always in the same place. It works in the middle of a step
:::

## Do it, or ask first?

Sort every action the agent can take into one of these four.

::: cards 2 heads
### Just do it {search} | success: Nothing changes
**Looking things up** Search files, read a calendar, compare prices

### Do it, then show it {pencil} | accent: Easy to throw away
**Making a draft** Fill in a form, write an email, build a plan

### Do it, and offer undo {undo-2} | warning: Can be put back
**Changing something** Move a meeting, rename a file, update a record

### Ask every time {hand} | danger: Can’t be undone
**Anything final** Send, submit, pay, delete, share outside the team
:::

## When it stops halfway

Someone pressed Stop, or a step failed.

::: facts
- Say what’s done | “Two of four steps are finished. Nothing was booked.”
- Keep the work | What it found stays on the page
- Offer the next move | Carry on, change the plan, or do it yourself
- Never hide it | A step that failed looks different from a step that’s done
:::

## Ask well

People can’t agree to something they can’t picture. Name the tool, and show what it will be given.[^mtool]

::: do
<ExampleCard title="Send this email to 14 people?" text="You can’t unsend it." :actions="['Send to 14', 'Read it first']" />

Name the action, the details and the way back.
:::
::: dont
<ExampleCard title="Allow the agent to continue?" text="It may perform actions." :actions="['OK', 'Always allow']" />

Ask for a blank check.
:::

## Before you ship

::: checklist Designing for agentic experiences checklist
- [ ] People see the plan first
- [ ] Final steps ask every time[^prev]
- [ ] Stop works in the middle of a step[^nheur]
- [ ] It says what it did and didn’t do
- [ ] Undo is offered wherever it’s possible
- [ ] Steps are announced to screen readers
:::

## Sources

::: related aside
- /ai/human-machine-teaming
- /ai/safe-exploration
- [Multi-agent orchestration](/patterns/multi-agent-orchestration) {patterns/multi-agent-orchestration}: When several agents share a task.
- [AI thinking states](/patterns/ai-thinking-states) {patterns/ai-thinking-states}: Show what AI is doing.
:::

[^mtool]: Model Context Protocol, "Specification: Tools".
  https://modelcontextprotocol.io/specification/2026-07-28/server/tools
  {accessed 2026-12-29}
[^prev]: W3C, WCAG 2.2, "Understanding 3.3.4: Error Prevention (Legal, Financial, Data)".
  https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data
  {accessed 2026-12-29}
[^nheur]: Nielsen Norman Group, "10 Usability Heuristics for User Interface Design".
  https://www.nngroup.com/articles/ten-usability-heuristics/
  {accessed 2026-12-29}
