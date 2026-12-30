::: hero
eyebrow: Pattern · AI
title: Multi-agent orchestration
description: Several AI helpers on one job can feel like a crowd. Show it as one team, with one plan.
spot: patterns/multi-agent-orchestration
reading-time: auto
:::

::: key-points
- Say who’s doing what
- One place to stop them all
- Show the result, not the chatter
:::

## Anatomy of a team at work

::: annotated A team at work
<AgentTeam />

1. One job: What you asked for, and how far along it is
2. One Stop: It stops everyone, and keeps what’s done
3. Who’s doing what: A plain name for the job, not “Agent 3”
4. Who needs you: It stands out, because it’s waiting
:::

## Do you need a team?

Start with one. Add more only when it helps.[^agents]

::: beside
<FigureCard figure="15×" text="How much more text a team of agents gets through than a chat, in one company’s own numbers." />

**A team earns its keep when**

- Parts can be done at the same time[^agents]
- Each part needs different skills
- The job is worth the extra cost[^multi]
:::

## Name them by their job

::: swaps words
- “Agent 3” | “Rules checker”
- “Orchestrator” | Nothing. It’s just the app
- “Zara, your research genius” | “Date finder”
- “Sub-task delegated” | “Date finder is checking May 4”
:::

## Who does what, and when

The same job, side by side. An empty space means they’re waiting.

```lanes Who does what, and when
| Plan | Look things up | Do it | Check
*You* {user} | Say yes | | | Say yes to sending
Rules {book-open} | | Reads the rules | |
Date {calendar} | | Checks May 4 | |
Form {file-text} | | | Fills in 4 pages |
Sender {mail} | | | | Sends it, after your yes
```

## Ask at the right time

::: cards 2 heads
### Before they start {list-checks}
<TeamPlan />

When it will cost a lot, or take a while.

### Before it’s real {shield-check}
<ExampleCard wide title="Send the form to the city?" text="Sender wants to email 4 pages. You can’t take it back." :actions="['Send it', 'Read it first']" />

When it can’t be undone.[^prev]
:::

## Three ways a team goes wrong

Researchers read through what teams of agents did, and sorted what went wrong into three groups.[^mast]

::: cards 3 heads checks
### A bad plan {pencil}
Jobs overlap, or nobody has one.

- Show the plan before it starts
- Give each one a clear job[^multi]

### Crossed wires {git-merge}
One doesn’t tell another what it found.

- Show each hand-over
- Say what was passed on

### Nobody checked {circle-check}
It says “done”, and it isn’t.

- Check it against what they asked
- Say what wasn’t checked
:::

## When they disagree

Show both. Don’t pick for people, and don’t hide it.

<TwoAnswers />

## When one of them fails

Keep the rest.

::: beside
<ExampleCard wide :lines="[['circle-check', 'Rules checker: 3 rules', 'success'], ['circle-check', 'Date finder: May 4 is free', 'success'], ['circle-x', 'Form filler couldn’t open page 3', 'danger']]" :actions="['Try that part again', 'Do it myself']" />

**Say three things**

- Which one failed
- What the others got done
- How to do just that part again
:::

## A list, not only a diagram

Diagrams are hard to follow with a screen reader, or on a phone.

::: do
<ExampleCard :lines="[['circle-check', 'Rules checker', 'success'], ['circle-check', 'Date finder', 'success'], ['loader-circle', 'Form filler', 'strong']]" />

Show a list. Add a diagram if it helps.
:::
::: dont
<BoxTangle />

Make a web of boxes the only way to see it.
:::

## Make it work for everyone

::: everyone
- {volume-2} Read out the big moments | “Date finder is done.” Not every step of every helper[^status]
- {keyboard} Put Stop before the list | Nobody should have to Tab past every helper to reach it[^order]
- {palette} Tell them apart by name | Not only by color or icon[^color]
- {circle-pause} Keep the screen calm | Lots of moving parts are hard to follow. Let people stop the movement[^pause]
:::

## Before you ship

::: checklist Multi-agent checklist
- [ ] One agent wouldn’t do the job as well[^agents]
- [ ] Each one has a plain name and a job
- [ ] You can see who did what
- [ ] It stops and asks before anything it can’t undo[^prev]
- [ ] One can fail without losing the rest
- [ ] It’s a list too, not only a diagram
:::

## Sources

::: related aside
- /ai/agent-roles-mental-models
- /ai/designing-for-agentic-experiences
- /ai/human-machine-teaming
- /ai/feedback-observability
:::

[^agents]: Anthropic, "Building effective AI agents".
  https://www.anthropic.com/research/building-effective-agents
  {accessed 2026-12-30}
[^multi]: Anthropic, "How we built our multi-agent research system".
  https://www.anthropic.com/engineering/multi-agent-research-system
  {accessed 2026-12-30}
[^prev]: W3C, "Understanding SC 3.3.4: Error Prevention (Legal, Financial, Data)".
  https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
  {accessed 2026-12-30}
[^mast]: Cemri and others, arXiv, "Why Do Multi-Agent LLM Systems Fail?".
  https://arxiv.org/abs/2503.13657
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
[^pause]: W3C, "Understanding SC 2.2.2: Pause, Stop, Hide".
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
  {accessed 2026-12-30}
