# Privacy and sensitive data

::: key-points
- Don’t ask for what you won’t use
- Say why, right beside the question
- Hide sensitive details until someone needs them
:::

## Before you add a question

Every personal detail you hold is one that can leak.[^pii]

| Ask | Then | Or |
| --- | --- | --- |
| **Do we need it to do the job?** | Yes: go on | No: don’t ask. Federal agencies may keep only what’s relevant and necessary[^act] |
| **Would something less personal do?** | Yes: ask for “Over 18”, not a birthday | No: go on |
| **Do we already have it?** | Yes: show it, and let them fix it[^redundant] | No: go on |
| **Can people say no?** | Yes: mark it “optional” | No: say what happens without it[^act] |
| **When will we delete it?** | You have a date: ask | No date yet: decide that first |

**Your privacy office decides what’s allowed.** This page helps you design it. Talk to them before you collect something new.

## The parts of a personal question

- **The legal notice**: Federal forms need one when answers go in a system of records. The best place is right under the form’s title.[^pas]
- **Hidden by default**: “Show” lets people check what they typed.
- **Why we ask**: One line, next to the question. Not in a policy nobody opens.
- **Another way**: Say what to do if they can’t or won’t.

## How sensitive is it?

A Social Security number is more sensitive than a ZIP code. Two harmless facts can be sensitive together, too.[^pii]

- **Everyday** (low): Work email, office, job title. Show it to people who need it. Nothing special.
- **Personal** (careful): Home address, phone, date of birth. Say why you ask. Leave it out of lists.
- **Sensitive** (most care): Social Security number, bank details, health. Hide it by default. Log who looks.

## Asking for a yes

A real choice is easy to refuse, and easy to change later.

- **Do**: Ask for one thing, and leave the box empty.
- **Don’t**: Tick it for them, or bundle several things into one yes.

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

- **Their own page** (everything): They can see all of it, after signing in.
- **The case worker** (part of it): Enough to be sure it’s the right person.
- **A report** (none of it): No names at all.

## When someone presses “Show”

- **Whose it is**: So nobody opens the wrong record.
- **Say it’s recorded**: People look less when they know.
- **It hides itself again**: After a minute, or when they leave.

## Keep it, then let it go

Look over what you hold on a schedule. If you no longer need it, get rid of it properly.[^pii]

- **Set an end date**: Decide how long before you collect the first one.
- **Tell people**: “We keep this for 3 years, then delete it”.
- **Really delete it**: Copies, exports and test data too.
- **Check the records schedule**: Federal records follow a schedule the National Archives approved.[^pii]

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

::: related aside
- [Form patterns](/patterns/forms)
- [Memory and personalization](/guidelines/ai/memory-personalization)
- [Recruiting users](/hcd/recruiting-users)
- [Delete and undo](/patterns/delete-undo)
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
