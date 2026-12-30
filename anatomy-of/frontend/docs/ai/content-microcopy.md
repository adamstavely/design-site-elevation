::: hero
eyebrow: AI guideline · The assistant
title: Content and microcopy
description: Small words do a lot of work around AI: what to ask, what’s happening, how sure it is and what to do next.
spot: ai/content-microcopy
reading-time: auto
:::

::: key-points
- Say what happens, not how clever it is
- Match the words to how sure it is
- Every message ends with something to do
:::

## Anatomy of a screen’s words

::: annotated Every word on one screen
<WordsOnScreen />

1. Label: “Made with AI”, the same everywhere
2. Answer: The answer first, then where it’s from
3. Reminder: What to check, not a blanket warning
4. Buttons: A verb. The same verbs as the rest of the site
5. Field label: Stays visible when they type
6. Privacy line: Before they type, not after
:::

## Say this, not that

The six lines most AI features need.

::: swaps words
- Ask me anything! | Ask about a permit, a fee or a form
- Thinking… | Reading 3 reports
- AI may make mistakes | Check dates and amounts before you send this
- Oops! Something went wrong | I couldn’t open that file. Try a PDF under 10 MB
- Regenerate response | Try again
- Are you sure? | Send this to 14 people?
:::

## Match the words to how sure it is

Clear words help people decide when to check.[^ptr]

| How sure | Say | Not |
| --- | --- | --- |
| It’s in the source | “The fee is $40. See the fee list.” | “I believe the fee is $40” |
| Likely, not certain | “This is probably form 7. Check the title.” | “It’s form 7” |
| Two answers | “The two pages disagree. Here are both.” | Picking one quietly |
| No idea | “I couldn’t find that. Try the permits desk.” | A confident guess |

## Three parts to a good error

What happened, what’s safe, and what to do next.[^nerr]

::: message
- danger | I couldn’t open that file. | What happened | Plain, and no blame
- success | Your question is still here. | What’s safe | Their words and files
- info | Try a PDF under 10 MB. | What to do | One clear step
:::

## Make it work for everyone

::: everyone
- {languages} Use short sentences and common words | They help people who are tired, in a hurry or new to English
- {volume-2} Make each button make sense alone | Screen readers can list buttons without the words around them. “Send to Dana”, not “Yes”[^heads]
- {palette} Say it in words, not only color or emoji | “I’m not sure” works for everyone. An orange dot doesn’t[^color]
- {languages} Spell out short forms the first time | “Request for proposal (RFP)”[^abbr]
:::

## Before you ship

::: checklist Content and microcopy checklist
- [ ] The field says what to ask about
- [ ] Waiting messages name the step
- [ ] The answer comes before the source
- [ ] Errors say what to do next
- [ ] It never sounds surer than it is
- [ ] New messages reach screen readers[^status]
:::

## Sources

::: related aside
- /voice-and-tone
- /ai/fallback-error-states
- /ai/identity-persona
- [AI components](app:/ai/components) {ai/ai-components}: Parts for chats, prompts and answers.
:::

[^ptr]: Google, People + AI Guidebook, "Explainability + Trust".
  https://pair.withgoogle.com/chapter/explainability-trust/
  {accessed 2026-12-29}
[^nerr]: Nielsen Norman Group, "Error-Message Guidelines".
  https://www.nngroup.com/articles/error-message-guidelines/
  {accessed 2026-12-29}
[^status]: W3C, WCAG 2.2, "Understanding 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages
  {accessed 2026-12-29}
[^heads]: W3C, "Understanding SC 2.4.6: Headings and Labels".
  https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^abbr]: W3C, "Understanding SC 3.1.4: Abbreviations".
  https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html
  {accessed 2026-12-30}
