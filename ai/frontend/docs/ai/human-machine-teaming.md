::: hero
eyebrow: AI guideline · Kinds of AI
title: Human-machine teaming
description: People and AI are good at different things. Decide who does what, who checks, and who’s responsible.
spot: ai/human-machine-teaming
reading-time: auto
:::

::: key-points
- Give AI the repetitive parts
- A person decides anything that affects someone
- Checking should be quicker than redoing
:::

## One permit, two pairs of hands

Follow a food stall permit across the desk.

```lanes One permit, step by step
| Arrives | Check | Question | Decide | Reply
Person {user} | | Looks at the two it flagged | Calls the owner | **Says yes or no** | Reads and sends
AI {sparkles} | Reads the form and pulls out the facts | Compares it with 12 rules. Flags two | | Shows the rules and the notes | Drafts the letter
```

| Handover | What gets passed along |
| --- | --- |
| AI to person | What it did, what it’s unsure of, and where to look first |
| Person to AI | The decision and the reason, so the draft says it right |
| Person to person | The whole history, in one place |

## Who’s good at what?

Hand over work that’s dull or huge. Help with work people care about.[^pun]

::: cards 2 heads
### AI {sparkles}
- **Reading a lot, quickly** 500 comments in a minute
- **Sorting and matching** Which of these look alike?
- **A first draft** Something to react to
- **Never getting bored** Page 400 gets the same care as page 1

### People {user}
- **Knowing what matters here** The office, the history, the exceptions
- **Being fair** Seeing the person behind the form
- **Handling surprises** The case nobody planned for
- **Being responsible** Someone who can explain and put it right
:::

## Keep people paying attention

When AI is usually right, people stop checking.[^nist] Design against it.

::: do
<ExampleCard title="2 of 12 need you" :lines="[['triangle-alert', 'No date on the insurance', 'warning'], ['triangle-alert', 'Address doesn’t match', 'warning']]" :actions="['Look at these']" />

Point to what needs a person’s eyes.
:::
::: dont
<ExampleCard title="48 permits are ready" text="AI has checked them all." :actions="['Approve all 48']" />

Make agreeing the easiest thing to do.
:::

## Someone is always responsible

For decisions with a big effect on people, federal agencies need human oversight, and a way to ask a person to look again.[^omb]

::: facts
- Name them | “Decided by the permits office”, never “Decided by AI”
- Give them time | If there’s no time to check, it isn’t being checked
- Give people a way back | A real person, a phone number and a deadline
:::

## Make it work for everyone

::: everyone
- {eye} Point in more than one way | What needs checking gets words, not only a highlight color[^color]
- {volume-2} Put what needs checking first | Nobody should have to listen to the whole file to find it
- {keyboard} Make fixing it quick by keyboard | Accept, change and reject all work without a mouse[^keyboard]
- {timer} Allow for different speeds | Never score people on how fast they check
:::

## Before you ship

::: checklist Human-machine teaming checklist
- [ ] It’s clear who does each step
- [ ] A person makes the decisions that affect someone
- [ ] What needs checking stands out
- [ ] Changing the AI’s answer is easy
- [ ] People can ask for a human to look again
- [ ] The work still gets done if the AI is off
:::

## Sources

::: related aside
- /ai/designing-for-agentic-experiences
- /ai/agent-roles-mental-models
- /ai/feedback-observability
- [Multi-agent orchestration](/patterns/multi-agent-orchestration) {patterns/multi-agent-orchestration}: When several agents share a task.
:::

[^pun]: Google, People + AI Guidebook, "User Needs + Defining Success".
  https://pair.withgoogle.com/chapter/user-needs/
  {accessed 2026-12-29}
[^nist]: NIST, "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile" (NIST AI 600-1).
  https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  {accessed 2026-12-29}
[^omb]: Office of Management and Budget, "M-25-21: Accelerating Federal Use of AI through Innovation, Governance, and Public Trust".
  https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf
  {accessed 2026-12-29}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
