::: hero
eyebrow: Pattern · AI
title: Agent-oriented onboarding
description: Four things to say before anyone types a word. Leave one out and people guess, usually wrong.
spot: patterns/agent-oriented-onboarding
reading-time: auto
:::

::: key-points
- Its job, its limits, what it sees, how to stop it
- Say it in the place they start
- Keep it to one screen
:::

## Anatomy of a helper’s first screen

Everything they need, and nothing to click through.

::: annotated The first screen
<HelperStart />

1. Its job: What it does for you, in one line[^pmm]
2. Its limits: What it won’t or can’t do[^pmm]
3. A way in: Real requests, ready to press
4. What it sees, and when to check: Before they share anything
:::

## What people wonder

Answer these before they have to ask.

::: cards 2 heads checks
### What’s it for? {briefcase}
- “I help you get city permits”
- Not “your smart assistant”

### What can it see? {eye}
- “Your permits, and nothing else”
- Say it again when that changes

### What will it do by itself? {hand}
- “I’ll always ask before I send anything”
- Then keep that promise[^prev]

### How do I stop it? {undo-2}
- Show Stop while it works
- Say how to turn it off for good
:::

## Say it well

::: swaps words
- “Hi! I’m Permi, your AI buddy!” | “I help you get city permits”
- “Ask me anything” | “Ask about a permit, a fee or a date”
- “I may produce inaccurate information” | “Check dates and fees before you rely on them”
- “By continuing you agree to…” | “I can see your permits, and nothing else”
:::

## Let them choose what it remembers

::: beside
<MemoryToggles />

**Keep it in plain sight**

- Say what it keeps, and why
- Let them change it any time
- Make forgetting one press
:::

## Make it work for everyone

::: everyone
- {focus} Don’t jump to the chat box | People using a screen reader would miss everything above it
- {volume-2} Put it in reading order | What it does, what it can’t do, then the box to type in[^seq]
- {keyboard} Make suggestions real buttons | Tab to one, press Enter, and it starts[^keyboard]
- {languages} Say which languages it knows | Before someone starts typing in theirs
:::

## Before you ship

::: checklist Onboarding checklist
- [ ] It says what it does, and what it can’t[^pmm]
- [ ] The first thing to try is small and real
- [ ] It says what it can see
- [ ] It asks before it does anything outside the chat[^prev]
- [ ] Suggestions work with a keyboard
- [ ] They can find the help again later
:::

## Sources

::: related aside
- /ai/agent-roles-mental-models
- /ai/safe-exploration
- /patterns/new-features-experiences
- /ai/designing-for-agentic-experiences
:::

[^pmm]: Google PAIR, "People + AI Guidebook: Mental Models".
  https://pair.withgoogle.com/chapter/mental-models/
  {accessed 2026-12-30}
[^prev]: W3C, "Understanding SC 3.3.4: Error Prevention (Legal, Financial, Data)".
  https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
  {accessed 2026-12-30}
[^seq]: W3C, "Understanding SC 1.3.2: Meaningful Sequence".
  https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
