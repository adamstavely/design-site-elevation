::: hero
eyebrow: Guideline
title: Privacy and sensitive data
description: Ask for less, say why you’re asking, and hide what people don’t need to see.
spot: guidelines/privacy
reading-time: auto
:::

::: key-points
- Don’t ask for what you won’t use
- Say why, right beside the question
- Hide sensitive details until someone needs them
:::

## Before you add a question

Every personal detail you hold is one that can leak.[^pii]

::: questions Before you add a question
1. Do we need it to do the job? | Yes: go on | No: don’t ask. Federal agencies may keep only what’s relevant and necessary[^act]
2. Would something less personal do? | Yes: ask for “Over 18”, not a birthday | No: go on
3. Do we already have it? | Yes: show it, and let them fix it[^redundant] | No: go on
4. Can people say no? | Yes: mark it “optional” | No: say what happens without it[^act]
5. When will we delete it? | You have a date: ask | No date yet: decide that first
:::

::: info Your privacy office decides what’s allowed
This page helps you design it. Talk to them before you collect something new.
:::

## Anatomy of a personal question

::: annotated A question about something personal
<PersonalQuestion />

1. The legal notice: Federal forms need one when answers go in a system of records. The best place is right under the form’s title[^pas]
2. Hidden by default: “Show” lets people check what they typed
3. Why we ask: One line, next to the question. Not in a policy nobody opens
4. Another way: Say what to do if they can’t or won’t
:::

## How sensitive is it?

A Social Security number is more sensitive than a ZIP code. Two harmless facts can be sensitive together, too.[^pii]

::: cards 3 heads
### Everyday {circle-check} | success: Low
Work email, office, job title

Show it to people who need it. Nothing special.

### Personal {circle-alert} | warning: Careful
Home address, phone, date of birth

Say why you ask. Leave it out of lists.

### Sensitive {shield-alert} | danger: Most care
Social Security number, bank details, health

Hide it by default. Log who looks.
:::

## Asking for a yes

A real choice is easy to refuse, and easy to change later.

::: do
<ExampleCard :ticks="[[false, 'Text me when my permit is ready']]" note="You can stop anytime in Settings." />

Ask for one thing, and leave the box empty.
:::
::: dont
<ExampleCard :ticks="[[true, 'I agree to the terms, texts, and sharing my data with partners']]" />

Tick it for them, or bundle several things into one yes.
:::

## Hide it on screen

Show just enough to recognize it.

| What | Show | Who sees the rest |
| --- | --- | --- |
| Social Security number | `•••-••-4321` | Only people whose job needs it. Log each look |
| Bank account | `Checking ••4021` | The person who owns it |
| Date of birth | Age, or “Over 18” | Whoever checks identity |
| Home address | City and state | Whoever mails things |
| Health details | “On file” | The case worker |

## What to show, and to whom

Same person, three screens.

::: cards 3 fit
### Their own page | accent: Everything
<ExampleCard title="Alex Example" :facts="['SSN 987-65-4321', 'March 14, 1988']" />

They can see all of it, after signing in

### The case worker | accent: Part of it
<ExampleCard title="Alex Example" :facts="['SSN •••-••-4321', 'Over 18']" />

Enough to be sure it’s the right person

### A report | accent: None of it
<ExampleCard title="Case 20418" :facts="['Denver, CO', 'Approved']" />

No names at all
:::

## When someone presses “Show”

::: annotated A Social Security number after someone presses “Show”
<SensitiveDetail />

1. Whose it is: So nobody opens the wrong record
2. Say it’s recorded: People look less when they know
3. It hides itself again: After a minute, or when they leave
:::

## Keep it, then let it go

Look over what you hold on a schedule. If you no longer need it, get rid of it properly.[^pii]

::: rows Keep it, then let it go
- {calendar-clock} Set an end date | Decide how long before you collect the first one
- {message-square-text} Tell people | “We keep this for 3 years, then delete it”
- {trash-2} Really delete it | Copies, exports and test data too
- {landmark} Check the records schedule | Federal records follow a schedule the National Archives approved[^pii]
:::

## Make it work for everyone

::: everyone
- {clipboard-paste} Let people paste | Blocking it in sign-in boxes makes people copy long codes by hand[^auth]
- {eye} Offer “Show” for hidden text | Hidden characters are harder for people with memory or reading difficulties[^auth]
- {copy-check} Don’t ask twice | If they gave it earlier in the same task, fill it in or offer it[^redundant]
- {volume-2} Say hidden numbers well | “Social Security number, ending 4 3 2 1”. Not nine dots
:::

## Before you ship

::: checklist Privacy checklist
- [ ] Every personal question has a reason beside it
- [ ] You’ve removed the fields nobody uses
- [ ] Sensitive numbers are hidden by default
- [ ] People can say no, and see what happens if they do
- [ ] There’s a date when it gets deleted
- [ ] Screenshots and test data use made-up people
:::

## Sources

::: related aside
- /patterns/forms
- /ai/memory-personalization
- /hcd/recruiting-users
- /patterns/delete-undo
:::

[^pii]: NIST, "SP 800-122, Guide to Protecting the Confidentiality of Personally Identifiable Information".
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf
  {accessed 2026-12-30}
[^act]: Cornell Law School, Legal Information Institute, "5 U.S.C. 552a, Records maintained on individuals".
  https://www.law.cornell.edu/uscode/text/5/552a
  {accessed 2026-12-30}
[^redundant]: W3C, "Understanding SC 3.3.7: Redundant Entry".
  https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
  {accessed 2026-12-30}
[^pas]: CMS, "CMS Information Collection: Privacy Act Statement".
  https://security.cms.gov/policy-guidance/cms-information-collection-privacy-act-statement
  {accessed 2026-12-30}
[^auth]: W3C, "Understanding SC 3.3.8: Accessible Authentication (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
  {accessed 2026-12-30}
