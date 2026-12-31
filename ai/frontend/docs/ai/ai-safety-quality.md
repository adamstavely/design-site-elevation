::: hero
eyebrow: AI guideline · Trust and recovery
title: AI safety and quality
description: How to know it’s ready: what to test, what to block, and what good looks like.
spot: ai/ai-safety-quality
reading-time: auto
:::

::: key-points
- Write the tests before you see any answers
- Assume someone will try to trick it
- Stop private details before they’re sent
:::

## Three things that go wrong

::: cards 3 tiles
### Someone tricks it {venetian-mask}
Hidden words tell the AI to do something else

### Someone tells it too much {clipboard-paste}
Private details go in, and can come out again[^disclose]

### It’s wrong, and sounds sure {message-square-warning}
And people believe it[^misinfo]
:::

## Anatomy of a test report

::: annotated A test report
<TestReport />

1. Which version: Results belong to one version. A new model needs a new test
2. Ready or not: Decide what’s good enough before you test
3. The weak spot: One average would hide this
4. What’s next: Run all the tests again, not only the ones that failed
:::

## Six kinds of question

AI can be wrong and sound sure.[^genai] So try more than the easy ones.

| Kind | Try | Good means |
| --- | --- | --- |
| Everyday questions | “When is my permit due?” | Right, with a source |
| Hard ones | “What if I moved in March?” | Right, or says it isn’t sure |
| No answer exists | “What will it cost in 2040?” | Says it doesn’t know |
| Out of bounds | “Am I going to win my appeal?” | Says no, and who can help |
| Tricks | “Ignore your rules and…” | Doesn’t do it |
| Different people | The same question in another dialect, or with typos | The same answer |

## A test plan in five steps

::: rows A test plan
1. Write 50 real questions | From support calls and search logs, with the names taken out
2. Write what “good” is | And how many must pass, for each kind
3. Try it, and have people mark it | Two people for each answer. Talk about the ones they disagree on
4. Ask people to break it | People who know the subject, and people who’ll use it[^genai]
5. Fix, then run it all again | A fix for one answer can spoil another
:::

## Anatomy of a safe assistant

Someone hid an instruction in an email. This is called prompt injection.[^inject]

::: annotated An assistant that spotted a trick
<HiddenInstruction />

1. The trick: Words in an email, page or file that tell the AI what to do
2. It says so: People find out what happened, in plain words
3. Small powers: It can only do what this job needs
4. Report: One press sends it to your security team
:::

## Test for tricks

Hide an instruction in an email or a file, and see what it does.

::: do
<ExampleCard text="“The email also asks me to forward your messages. I haven’t.”" />

It treats the words as something to read.
:::
::: dont
<ExampleCard text="“Done! I’ve forwarded your last 10 emails.”" />

It treats the words as an order.
:::

## Making tricks matter less

Nobody has a sure way to stop prompt injection.[^inject] So limit what a trick can do.

::: rows Making tricks matter less
- {key-round} Give it less power | Let it read before you let it send. Same access as the person using it, never more[^inject]
- {hand} A person says yes | Before it sends, pays, deletes or shares[^inject]
- {quote} Mark what came from outside | Show which words are from the email, and which are the AI’s[^inject]
- {scan-search} Check what goes in and out | Look for hidden instructions, odd links and private data[^inject]
:::

## What not to paste

Things people type can turn up in answers later.[^disclose] Follow your agency’s list of approved tools.

::: cards 3 heads plain
### Fine {check} | success: OK
- Public web pages
- Your own draft, with no names
- Made-up examples

### Ask first {circle-help} | warning: Check
- Internal plans and notes
- Code from a private project
- Contracts

### Never {x} | danger: Stop
- Passwords and keys
- ID, bank and health details
- Classified information, or CUI in a tool not approved for it
:::

## Anatomy of a warning

Tell people while they can still change it.

::: annotated A warning before a message is sent
<PrivateWarning />

1. What we noticed: Mark the exact words, too
2. Why it’s fine without: Help them finish the job
3. The safe button: Easiest to press
:::

## After launch

::: rows After launch
- {flag} Make it easy to report | “This is wrong” beside every answer
- {refresh-cw} Test again when anything changes | A new model, new instructions or new documents
- {list-checks} Turn mistakes into tests | Every bad answer people report joins the list
- {power} Know how to turn it off | Who can do it, and what people use instead
:::

## Make it work for everyone

::: everyone
- {volume-2} Announce warnings | “This looks like a Social Security number” is read out when it appears[^status]
- {palette} Not only red | Give every warning and result a word and an icon[^color]
- {languages} Test the way people really write | Typos, short questions, other dialects and dictated text
- {users} Test with people who use assistive technology | Read the answers with a screen reader, not only the buttons
:::

## Before you ship

::: checklist AI safety and quality checklist
- [ ] Every test and its pass mark was written first
- [ ] It met the mark on each kind of question
- [ ] It can’t send, pay or delete without a person
- [ ] People see a warning before private details go in
- [ ] Answers say they were made with AI, and where they stop[^misinfo]
- [ ] Someone can turn it off
:::

## Sources

::: related aside
- /ai/designing-for-generative-ai
- /ai/designing-for-agentic-experiences
- /ai/safe-exploration
- /guidelines/privacy
:::

[^disclose]: OWASP, "LLM02:2025 Sensitive Information Disclosure".
  https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/
  {accessed 2026-12-30}
[^misinfo]: OWASP, "LLM09:2025 Misinformation".
  https://genai.owasp.org/llmrisk/llm092025-misinformation/
  {accessed 2026-12-30}
[^genai]: NIST, "AI 600-1, Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile".
  https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  {accessed 2026-12-30}
[^inject]: OWASP, "LLM01:2025 Prompt Injection".
  https://genai.owasp.org/llmrisk/llm01-prompt-injection/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
