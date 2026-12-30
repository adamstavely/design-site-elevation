::: hero
eyebrow: AI guideline · The assistant
title: Memory and personalization
description: Remembering saves people time, and it can surprise them. Show what’s kept and why, and make it easy to delete.
spot: ai/memory-personalization
reading-time: auto
:::

::: key-points
- Ask before you remember
- Show everything that’s kept, in one place
- Forgetting is one click, and it’s real
:::

## Anatomy of a memory page

::: annotated A page of everything it remembers
<MemoryPage />

1. One switch: Off means off, and nothing breaks
2. In plain words: A sentence, not “home_airport”
3. Where it came from: They said it, or it was worked out
4. Change or forget: On every line
5. Forget everything: Asks once, then it’s gone
:::

## From asking to forgetting

One fact, four moments.

::: cards 2 beside
### Ask
<ExampleCard title="Remember that you travel from Denver?" :actions="['Remember', 'No']" />

At the moment it’s useful, one thing at a time

### Use
<ExampleCard text="I looked for flights from Denver, because you asked me to remember it." link="Change" />

Say when a memory shaped the answer

### Show
<ExampleCard title="You travel from Denver" icon="map-pin" note="Saved May 2" />

Everything on one page, with the date

### Forget
<ExampleCard :lines="[['circle-check', 'Forgotten. I won’t use it again.', 'success']]" />

Say it’s done, and mean it
:::

## What should it remember?

When you’re not sure, don’t keep it. Privacy is a risk to manage from the start.[^priv]

::: cards 3 badges
### Remember {check} | success
- Language and text size
- Units, like miles
- The form they’re halfway through

It saves typing, and nobody minds

### Ask first {circle-help} | warning
- Home airport
- Name of their manager
- Topics they often look up

Useful, but it’s about them

### Never keep {x} | danger
- ID and card numbers
- Health details
- Anything about someone else

The harm is bigger than the help
:::

## Never ask twice

Memory’s best job. If they’ve typed it once in this task, fill it in or offer it.[^redund]

::: do
<ExampleCard field="Traveling from" value="Denver" />

Fill it in, and let them change it.
:::
::: dont
<ExampleCard field="Traveling from" />

Make them type it again on the next page.
:::

## Helpful, not creepy

The difference is whether they’d be surprised.

::: do
<ExampleCard text="From Denver again? You asked me to remember it." />

Use what they told you, and say so.
:::
::: dont
<ExampleCard text="You usually look for trains after an argument with your manager. Rough week?" />

Use what you noticed, and act casual.
:::

## Make it work for everyone

::: everyone
- {zoom-in} Remember how people like to read | Bigger text, less motion, captions on. Don’t ask why
- {volume-2} Name each button for its line | “Forget home airport”, not ten buttons called “Forget”[^heads]
- {focus} Keep their place when a line goes | Move to the next line, not the top of the page[^order]
- {volume-2} Say that it’s gone | “Home airport forgotten”[^status]
:::

## Before you ship

::: checklist Memory and personalization checklist
- [ ] It asks before keeping anything personal
- [ ] Every memory is on one page
- [ ] Each line can be changed or forgotten
- [ ] It says when a memory was used
- [ ] Turning it off breaks nothing
- [ ] ID numbers and health details are never kept
:::

## Sources

::: related aside
- /ai/feedback-observability
- /ai/agent-roles-mental-models
- /ai/content-microcopy
- [Forms](/components/forms) {foundations/component-composition}: Fields, labels and errors.
:::

[^priv]: NIST, "Privacy Framework".
  https://www.nist.gov/privacy-framework
  {accessed 2026-12-29}
[^redund]: W3C, WCAG 2.2, "Understanding 3.3.7: Redundant Entry".
  https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry
  {accessed 2026-12-29}
[^heads]: W3C, "Understanding SC 2.4.6: Headings and Labels".
  https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html
  {accessed 2026-12-30}
[^order]: W3C, "Understanding SC 2.4.3: Focus Order".
  https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
