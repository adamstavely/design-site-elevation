::: hero
eyebrow: AI guideline · Kinds of AI
title: Designing for generative AI
description: AI can write, summarize and draw. It can also be wrong and sound sure. Help people check it, change it and decide.
spot: ai/designing-for-generative-ai
reading-time: auto
:::

::: key-points
- Say what was made with AI
- Put the source next to the claim
- Nothing goes out until a person says so
:::

## Anatomy of an answer people can check

::: annotated An answer people can check
<AnswerToCheck />

1. A label: The same words everywhere: “Made with AI”
2. What it doesn’t know: Said plainly, not filled in with a guess
3. The source: Opens at the right page, not the front cover
4. What to do next: Edit comes before use
5. Feedback: Two buttons, each with a name
:::

## How much checking does it need?

Think about what happens if it’s wrong. People should know when to trust it and when to use their own judgment.[^ptr]

| Task | If it’s wrong | Show | People should |
| --- | --- | --- | --- |
| Ideas for a team event | <HarmLevel :level="1" /> | A label | Nothing else. A bad idea costs nothing |
| A summary of a long report | <HarmLevel :level="2" /> | A label and sources | Skim it against the original |
| A letter to a resident | <HarmLevel :level="3" /> | Sources, and an editing step | Read every word before sending |
| Who gets a benefit | <HarmLevel :level="4" /> | Don’t use a generated answer | A person decides, using the rules |

## While it’s writing

After a second, people notice the wait. After ten, their attention goes elsewhere.[^nresp]

::: numbers
- 1 second | Show it started | Their message appears, with “Working on it”
- 10 seconds | Say what it’s doing | “Reading 3 reports.” Words appear as they’re written
- Longer | Let them go | Keep working, and tell them when it’s ready
:::

## It can sound sure and be wrong

The US standards institute calls this “confabulation”: false content, stated with confidence.[^nist]

::: do
<ExampleCard text="Based on 3 reports from this year. None of them covers winter." />

Say what the answer is based on, and where it stops.
:::
::: dont
<ExampleCard text="Winter visits fell by half." chip="97% sure" />

Show a score nobody can check.
:::

## A better blank box

::: do
<ExampleCard examples :options="['Summarize this report in five lines', 'Turn my notes into an email']" />

Offer real examples people can click and change.
:::
::: dont
<ExampleCard value="Ask me anything!" />

Leave an empty box that could do anything.
:::

## Make it work for everyone

::: everyone
- {volume-2} Say when it’s ready, not every word | “Your answer is ready.” Then let people read it at their own speed[^status2]
- {keyboard} Reach every button by keyboard | Stop, Edit, the sources and the feedback buttons[^keyboard]
- {circle-pause} Let people turn off word-by-word writing | Some would rather see the whole answer at once[^pause]
- {eye} Check what the AI makes, too | Headings in order, and words for every picture[^nontx]
:::

## Before you ship

::: checklist Designing for generative AI checklist
- [ ] Everything AI made has a label
- [ ] Claims link to a source
- [ ] People can edit before they use it
- [ ] There’s a Stop button
- [ ] Screen readers hear when it’s done[^status]
- [ ] You can do the task without AI
:::

## Sources

::: related aside
- /ai/content-microcopy
- /ai/feedback-observability
- [AI components](app:/ai/components) {ai/ai-components}: Parts for chats, prompts and answers.
- [Alt text generator](app:/tools/alt-text-generator) {tools/alt-text-generator}: Draft alt text, then check it.
:::

[^ptr]: Google, People + AI Guidebook, "Explainability + Trust".
  https://pair.withgoogle.com/chapter/explainability-trust/
  {accessed 2026-12-29}
[^nresp]: Nielsen Norman Group, "Response Time Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-29}
[^nist]: NIST, "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile" (NIST AI 600-1).
  https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  {accessed 2026-12-29}
[^status]: W3C, WCAG 2.2, "Understanding 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages
  {accessed 2026-12-29}
[^status2]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^pause]: W3C, "Understanding SC 2.2.2: Pause, Stop, Hide".
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
  {accessed 2026-12-30}
[^nontx]: W3C, "Understanding SC 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
