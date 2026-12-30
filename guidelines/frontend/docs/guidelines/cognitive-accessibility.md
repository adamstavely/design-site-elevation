::: hero
eyebrow: Guideline
title: Cognitive accessibility
description: Start with what someone finds hard. Then see what to change.
spot: guidelines/cognitive
reading-time: auto
:::

::: key-points
- Start with the difficulty, not the diagnosis
- Most fixes are fewer things, not more
- Check your page against all five
:::

## Who it helps

You can’t tell by looking, and many people won’t say.

::: cards 3 tiles
### Every day {user}
Dyslexia, ADHD, autism, memory loss, brain injury

### Some days {cloud-rain}
Tired, in pain, stressed, or just had bad news

### Right now {bell-ring}
Noise, a phone call, a child asking for lunch
:::

## What’s hard?

::: tabs checks What’s hard?
### Remembering
<ExampleCard over="You told us" title="12 Example St, Denver" link="Change" :actions="['Use this address']" />

**Remembering**

- Show it again, so they don’t have to look back
- Fill in what they already told you[^redundant]
- Let them paste codes and passwords[^auth]

Try this: put the page away for ten minutes. Can you pick up where you left off?

### Focusing
<ExampleCard over="Step 2 of 3" title="Where should we mail your permit?" value="12 Example St" :actions="['Continue']" />

**Focusing**

- Keep still. Nothing moves or pops up
- Ask for one thing on each page
- Put everything else behind a link

Try this: ask someone to finish the page while you talk to them.

### Reading
<ExampleCard title="Pay $25" text="Use a card or a bank account." wide :actions="['Pay now']" />

**Reading**

- Short sentences, with one idea in each[^coga]
- Use the words they’d use
- Put the main thing first

Try this: read it aloud. Does it sound like a person?

### Deciding
<ChoiceList :options="[['Standard', 'Most people'], ['Fast']]" more="See 2 more" />

**Deciding**

- Offer a few, and suggest one
- Say what each one is for
- Let them change their mind later

Try this: count the choices on the page. Which ones could go?

### Time
<ExampleCard title="Do you need more time?" text="Your answers are saved." wide :actions="['Stay signed in']" />

**Time**

- No limits, or let them add more[^timing]
- Save as they go
- Warn them before time runs out

Try this: fill in the page at half your usual speed.
:::

## Find it fast

| If this is hard | People might | So |
| --- | --- | --- |
| Remembering | Forget what the last page said | Show it again[^redundant] |
| Focusing | Lose their place when something moves | Keep still. One task on a page |
| Reading | Read a line three times | Short sentences, plain words[^coga] |
| Deciding | Freeze when there are nine choices | Offer a few, and suggest one |
| Time | Need twice as long | No limits, or let them add more[^timing] |
| Asking for help | Not want to call | Offer a way to write, too[^help] |

## Anatomy of a calm page

::: annotated One question on a calm page
<CalmPage />

1. Where they are: And how much is left
2. It’s saved: So they can stop, and come back
3. One question: In the words they’d use
4. Nothing to remember: Show what they already told you[^redundant]
5. Help, in the same place: On every page, in the same corner[^help]
:::

## One choice, made easier

::: do
<ChoiceList :options="[['Standard', 'Most people'], ['Fast']]" more="See 2 more" />

Offer a few, and say which one most people need.
:::
::: dont
<ChoiceList :options="[['Class A-1'], ['Class A-2'], ['Class B, limited'], ['Class B, special']]" />

Show everything at once, with names only you know.
:::

## Say it more simply

::: swaps words
- “Your session will be terminated due to inactivity” | “Are you still there? We’ll keep your answers”
- “Invalid input” | “Type a date, like April 3, 2027”
- “Remit payment to the undersigned” | “Pay $25”
- Three paragraphs before the first question | One line. The rest behind “Why we ask”
:::

## Give people time

If there’s a limit, warn them, and let them add more.[^timing]

::: do
<ExampleCard title="Do you need more time?" text="You’ll be signed out in 2 minutes. Your answers are saved." wide :actions="['Stay signed in']" />

Ask before time runs out, and keep their work.
:::
::: dont
<SignedOut />

Sign them out without a word, and lose it all.
:::

## Signing in

Don’t make people solve, copy or remember something to get in.[^auth]

| Way | Is it OK? | Why |
| --- | --- | --- |
| A saved password, or a passkey | :check[Yes] | The device remembers it for them |
| A code they can paste | :check[Yes] | Nothing to remember or retype |
| A code they have to retype | :cross[Not alone] | Offer another way too |
| A puzzle, or twisted letters | :cross[No] | It’s a memory and thinking test |

## Make it work for everyone

::: everyone
- {heading} Use real headings and lists | They help people skim, and people who listen
- {text-cursor-input} Keep labels in view | A hint that vanishes when you type has to be remembered[^labels]
- {life-buoy} Say how to fix it | Name the problem and suggest an answer[^suggest]
- {users} Test with the people it’s for | Include people with learning and memory disabilities[^coga]
:::

## Before you ship

::: checklist Cognitive accessibility checklist
- [ ] Each page asks for one thing
- [ ] People can stop, and come back later
- [ ] Nothing they already told you is asked again
- [ ] Help is in the same place on every page
- [ ] There’s no puzzle to sign in
- [ ] Someone read it aloud, and it sounded like a person
:::

## Sources

::: related aside
- /accessibility
- /voice-and-tone
- /patterns/forms
- /patterns/error-handling
:::

[^redundant]: W3C, "Understanding SC 3.3.7: Redundant Entry".
  https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
  {accessed 2026-12-30}
[^auth]: W3C, "Understanding SC 3.3.8: Accessible Authentication (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
  {accessed 2026-12-30}
[^coga]: W3C, "Making Content Usable for People with Cognitive and Learning Disabilities".
  https://www.w3.org/TR/coga-usable/
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
[^help]: W3C, "Understanding SC 3.2.6: Consistent Help".
  https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
  {accessed 2026-12-30}
[^labels]: W3C, "Understanding SC 3.3.2: Labels or Instructions".
  https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
  {accessed 2026-12-30}
[^suggest]: W3C, "Understanding SC 3.3.3: Error Suggestion".
  https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
  {accessed 2026-12-30}
