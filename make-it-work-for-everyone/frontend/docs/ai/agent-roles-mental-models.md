::: hero
eyebrow: AI guideline · The assistant
title: Agent roles and mental models
description: People guess how an AI works from its name, its look and what it does first. Give it one clear role, so they guess right.
spot: ai/agent-roles-mental-models
reading-time: auto
:::

::: key-points
- One assistant, one clear job
- Say what it can’t do as early as what it can
- Watch what people expect, then fix the gap
:::

## The first screen sets the picture

Tell people what it can do, what it can’t, and how it may change.[^pmm]

::: annotated The first screen of a policy finder
<FirstScreen />

1. The job, in one line: A verb and a result, not “your smart companion”
2. What it’s good for: Two or three things. Not a full list
3. What it isn’t for: Right beside it, just as easy to read
4. Real examples: They teach the role faster than a description
5. What it knows: What it has read, and how fresh it is
:::

## What people think, and what’s true

People act on what they believe about a system, even when it’s wrong.[^nmm]

::: beliefs
- It knows everything about our agency | It has read 214 policy pages, up to June | Say what it has read, and the date
- It remembers what I said last week | Each chat starts fresh | Say so at the top of a new chat
- It looked that up | It wrote something likely | Show a source, or say there isn’t one
- If it’s wrong, it’ll warn me | It can’t always tell | Ask people to check what matters
:::

## Name the job

The name is the first clue.

::: swaps words
- Genie | Policy finder
- Super Assistant | Form checker
- Agent 3 | Travel booking
- Ask me anything | Ask about a permit
:::

## When there’s more than one

Several agents can work together. People should only have to learn one.

::: do
<ExampleCard title="Travel helper" icon="sparkles" :lines="[['circle-check', 'Rules: checked', 'success'], ['loader-circle', 'Trains: looking']]" />

Keep one front door. It says who’s helping.
:::
::: dont
<ExampleCard title="Choose an agent" :options="['Planner', 'Router', 'Policy-2', 'Orchestrator']" />

Make people pick from a crowd.
:::

## Make it work for everyone

::: everyone
- {languages} Keep the words plain | “Checks forms”, not “validates submissions”
- {volume-2} Say the role first | The name and the job come before the examples, for screen readers too[^seq]
- {keyboard} Make the examples real buttons | People can Tab to each one and press Enter[^keyboard]
- {eye} Say what a drawing shows | If a picture explains the role, explain it in words as well[^nontx]
:::

## Before you ship

::: checklist Agent roles and mental models checklist
- [ ] The job fits in one sentence
- [ ] Limits sit next to abilities
- [ ] It says what it has read, and when
- [ ] The name says what it does
- [ ] People have one place to start
- [ ] You’ve tested what people expect
:::

## Sources

::: related aside
- /ai/identity-persona
- [Agent-oriented onboarding](/patterns/agent-oriented-onboarding) {patterns/agent-oriented-onboarding}: Introduce people to an agent.
- /ai/human-machine-teaming
- [User research](app:/hcd/research) {research/hcd-research}: Methods and practices.
:::

[^pmm]: Google, People + AI Guidebook, "Mental Models".
  https://pair.withgoogle.com/chapter/mental-models/
  {accessed 2026-12-29}
[^nmm]: Nielsen Norman Group, "Mental Models and User Experience Design".
  https://www.nngroup.com/articles/mental-models/
  {accessed 2026-12-29}
[^seq]: W3C, "Understanding SC 1.3.2: Meaningful Sequence".
  https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^nontx]: W3C, "Understanding SC 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
