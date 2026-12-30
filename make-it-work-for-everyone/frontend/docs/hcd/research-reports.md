::: hero
eyebrow: HCD guideline · Doing research
title: Research reports
description: Say what you learned and what to do about it, so the people who decide can act.
spot: research/research-reports
reading-time: auto
:::

::: key-points
- Put the answer on page one
- Every finding has evidence
- People are P1 and P2, never names
:::

## Anatomy of a finding

Made up, but it shows every part.

::: annotated A finding
<ResearchFinding />

1. What happened: A full sentence. Not “Address issues”
2. How bad it is: So the worst gets fixed first
3. What you saw: A count, not a percentage
4. Their words: Short, with a number, not a name
5. What to do: With someone to do it
:::

## How bad is it?

Think about how many people it hits, how hard it hits, and whether it keeps happening.[^nsev]

| Level | What it means | Example |
| --- | --- | --- |
| :badge[danger: Critical] | People can’t finish, or could be harmed | The wrong person gets paid |
| :badge[warning: High] | A long delay, or many errors | Most people look in the wrong place |
| :badge[accent: Medium] | Slows people down, but they recover | They miss a button, then find it |
| :badge[Low] | A small annoyance | A date is in an odd format |

::: warning If someone with a disability can’t finish, it’s critical
Even if it happened to only one person in your study.
:::

## Write it so it’s useful

::: swaps words
- The address field caused errors | People typed their apartment number in the street line, and the form refused it
- 75% of users struggled | 6 of 8 people looked in the wrong place
- Users were confused | People opened the menu three times, then stopped
- Improve navigation | Put “Change your address” under Contact us
:::

## Who’s it for?

Not every study needs a long report.

::: cards 2 heads plain
### The team {zap} | success: Fast
**One page.** The top findings and what to fix.

*Within a day or two*

### Leaders and policy {landmark} | accent: Complete
**Full report.** When it affects rules, money or other teams.

*Within two or three weeks*

### People who need convincing {video} | warning: Ask first
**Short clips.** Two minutes of real people.

*Only if they agreed to it*[^gcon]

### A team that’s stuck {users} | accent: Together
**A workshop.** Look at it together, and choose.

*An hour or two*
:::

## What goes in a full report

Most people stop after the first page. Make it count.

::: facts
- 1. The short version | Three to five findings, and what to do
- 2. Why you did it | The decision, and your questions
- 3. How, and who | What you did, who took part, and who was missing
- 4. Findings | Each with evidence and how bad it is. Include what worked
- 5. What to do | One for each finding, with an owner
- 6. What you can’t say | What a small study doesn’t show
- Extras | Your guide, tasks and raw numbers
:::

## Make it work for everyone

::: everyone
- {volume-2} Use real headings and lists | Screen readers use them to move around[^relations]
- {eye} Put what a chart shows in words | “6 of 8 people looked in the wrong place”[^nontx]
- {languages} Put captions on every clip | And say what’s on the screen if nobody says it[^cap]
- {accessibility} Say who you didn’t hear from | If nobody used a screen reader, write that down
:::

## Before you share it

::: checklist Research reports checklist
- [ ] No names, or details that point to someone[^gpriv]
- [ ] Everyone in a clip agreed to it
- [ ] It works with a screen reader[^s508]
- [ ] Charts have the numbers in text too
- [ ] It’s in the HCD reports library
- [ ] There’s a date to check what changed
:::

## Sources

::: related aside
- [HCD reports](app:/research/hcd-reports) {research/hcd-reports}: Reports from across the agency.
- [Research insights](app:/research/insights) {research/research-insights}: What we’ve learned so far.
- /hcd/research
- /hcd/conducting-interviews
:::

[^nsev]: Nielsen Norman Group, "Severity Ratings for Usability Problems".
  https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/
  {accessed 2026-12-30}
[^gcon]: GOV.UK Service Manual, "Getting informed consent for user research".
  https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research
  {accessed 2026-12-30}
[^gpriv]: GOV.UK Service Manual, "Managing user research data and participant privacy".
  https://www.gov.uk/service-manual/user-research/managing-user-research-data-participant-privacy
  {accessed 2026-12-30}
[^s508]: U.S. Access Board, "Revised 508 Standards".
  https://www.access-board.gov/ict/
  {accessed 2026-12-30}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^nontx]: W3C, "Understanding SC 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
  {accessed 2026-12-30}
[^cap]: W3C, "Understanding SC 1.2.2: Captions (Prerecorded)".
  https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html
  {accessed 2026-12-30}
