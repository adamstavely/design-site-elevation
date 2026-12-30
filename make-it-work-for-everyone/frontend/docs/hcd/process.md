::: hero
eyebrow: HCD guideline · How we work
title: HCD process
description: Four phases that take a team from “something’s wrong” to “this works”. Then around again.
spot: research/hcd-process
reading-time: auto
:::

::: key-points
- Understand the problem before you pick an answer
- Try more than one idea
- Keep measuring after launch
:::

## The four phases

::: cards 2 heads plain
### Discover {search} | accent: What’s going on?
- Read what’s been studied already
- Watch people do it today
- Leave with: findings, and a map of how it works now

### Define {crosshair} | accent: What matters most?
- Sort what you saw into patterns
- Agree on one problem to solve
- Leave with: a problem statement and a measure

### Develop {pencil-ruler} | accent: What might work?
- Sketch several answers
- Test them while they’re cheap to change
- Leave with: a design people have used

### Deliver {rocket} | accent: Does it work?
- Ship a small piece, then the next
- Watch what happens
- Leave with: a live service and what you learned
:::

## Write a problem people can solve

Who, what gets in the way, and how you know.

::: message
- info | People renewing a benefit online | Who | A real group, doing a real thing
- danger | leave at the income step because it asks for figures they don’t have | What gets in the way | The cause, not a missing feature
- success | (12 of 15 people we watched). | How you know | What you saw, and how many
:::

## Stay one sprint ahead

Research tests what gets built next, so nobody waits.

```lanes Research and build, sprint by sprint
| Sprint 1 | Sprint 2 | Sprint 3
*Research* {search} | Test sketches of the income step | Test sketches of photo upload | Watch the live income step
Build {code} | Set up the form | Build the income step | Build photo upload
```

## Who does what

Everyone watches sessions. Aim for two hours every six weeks.[^spool]

| Role | What they bring |
| --- | --- |
| Product owner | Owns the problem, and the trade-offs |
| Researcher | Runs studies, and gets findings into decisions |
| Designers | Try answers: screens, words and the whole service |
| Engineers | What’s possible, and code that everyone can use |
| Accessibility specialist | Reviews early, and tests with assistive technology |
| Policy and program staff | What the rules say, and what can change |

## Make it work for everyone

::: everyone
- {accessibility} Include people with disabilities in every phase | Not in one test at the end
- {keyboard} Try early versions with a keyboard | As soon as there’s something to click[^keyboard]
- {palette} Check contrast in the drawing | It’s cheaper to fix there than in code[^contrast]
- {eye} Share the team’s work in words too | A map on the wall leaves out anyone who can’t see it, or isn’t in the room
:::

## Before you move on

::: checklist HCD process checklist
- [ ] We talked to users before choosing
- [ ] The problem is written down, with a measure
- [ ] We tried more than one idea
- [ ] People with disabilities took part
- [ ] We’ve asked about clearance
- [ ] Findings are where others can find them
:::

## Sources

::: related aside
- /hcd/principles
- /hcd/research-methods
- [Journey maps](app:/research/journey-maps) {research/journey-maps}: See a whole service at once.
- /hcd/research
:::

[^spool]: Center Centre, "Fast Path to a Great UX: Increased Exposure Hours".
  https://articles.centercentre.com/user_exposure_hours/
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^contrast]: W3C, "Understanding SC 1.4.3: Contrast (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  {accessed 2026-12-30}
