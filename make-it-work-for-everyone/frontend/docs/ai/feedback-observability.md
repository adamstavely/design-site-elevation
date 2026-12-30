::: hero
eyebrow: AI guideline · Trust and recovery
title: Feedback and observability
description: Show people what the AI is doing and why. Then make it easy to say when it’s wrong, and act on what they tell you.
spot: ai/feedback-observability
reading-time: auto
:::

::: key-points
- Say what’s happening in plain words
- Two clicks to report a problem
- Tell people what their feedback changed
:::

## Anatomy of an answer that shows its work

::: annotated An answer that shows its work
<ShowsItsWork />

1. Status: Says when it’s working, and when it’s done[^nheur]
2. The reason: Why this answer, in half a sentence
3. The steps: Closed until someone wants them
4. Two buttons: Words, not only thumbs. The chosen one stays marked
5. One follow-up: Short choices, all optional
6. What gets sent: Said before it’s sent, with a way out[^pfb]
:::

## Three depths of detail

Most people need a line. Some need a page. Give each their own.

::: depths
### A glance | Always there | Everyone
<ExampleCard :lines="[['loader-circle', 'Checking the travel rules']]" />

What’s happening now, in one line

### A look | One click | Anyone who wonders why
<ExampleCard title="How I got this" :lines="[['circle-check', 'Read your calendar'], ['circle-check', 'Compared 3 trains'], ['circle-check', 'Checked the travel rules']]" />

The steps and the sources

### The full record | A separate page | The team that runs it
<ExampleCard :log="['9:41:02 read calendar', '9:41:05 search trains, 3 found', '9:41:09 check rules, passed']" />

Every step, with times and what was used
:::

## Keep people posted

Say what’s happening, sooner than you think you need to.[^nresp]

::: numbers
- 1 second | Show it heard them | “Working on it”
- 10 seconds | Name the step | “Checking the travel rules”
- 1 minute | Let them leave | “I’ll tell you when it’s ready”
:::

## Where does feedback go?

A thumbs-down that nobody reads is worse than no button.

::: flow Where feedback goes
1. {thumbs-down} Someone says | “It’s out of date”
2. {inbox} It’s sorted | By problem, not by date
3. {user-search} A person looks | At the question and the answer
4. {wrench} Something’s fixed | A source, a rule or the words
5. {megaphone} They hear back | “We updated the fee list”
:::

Then it starts again. Tell people how long it takes, and what changed.[^pfb]

## What the team should watch

Five numbers for one page, looked at every week.

::: facts
- Finished | How often people get what they came for
- Rewritten | How much they change before using it
- Not helpful | Grouped by reason
- Asked for a person | And what they’d asked first
- Slow or failed | How often, and how long people waited
:::

## Make it work for everyone

::: everyone
- {volume-2} Say which button is chosen | People should hear “Not helpful, pressed”[^name]
- {keyboard} Open the steps by keyboard | And say if they’re open or closed[^name]
- {volume-2} Say that it was sent | “Thanks. We got your report.” Leave focus where it is[^status2]
- {timer} Don’t close the question by itself | Some people need longer to answer[^timing]
:::

## Before you ship

::: checklist Feedback and observability checklist
- [ ] Status is always in words
- [ ] “How I got this” opens the steps
- [ ] Feedback buttons have names
- [ ] People know what gets sent
- [ ] Someone reads the reports
- [ ] Status changes reach screen readers[^status]
:::

## Sources

::: related aside
- [AI thinking states](/patterns/ai-thinking-states) {patterns/ai-thinking-states}: Show what AI is doing.
- /ai/fallback-error-states
- /ai/human-machine-teaming
- [User research](app:/hcd/research) {research/hcd-research}: Methods and practices.
:::

[^nheur]: Nielsen Norman Group, "10 Usability Heuristics for User Interface Design".
  https://www.nngroup.com/articles/ten-usability-heuristics/
  {accessed 2026-12-29}
[^pfb]: Google, People + AI Guidebook, "Feedback + Control".
  https://pair.withgoogle.com/chapter/feedback-controls/
  {accessed 2026-12-29}
[^nresp]: Nielsen Norman Group, "Response Time Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-29}
[^status]: W3C, WCAG 2.2, "Understanding 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages
  {accessed 2026-12-29}
[^name]: W3C, "Understanding SC 4.1.2: Name, Role, Value".
  https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
  {accessed 2026-12-30}
[^status2]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
