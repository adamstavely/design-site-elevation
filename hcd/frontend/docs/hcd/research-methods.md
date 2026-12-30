::: hero
eyebrow: HCD guideline · Doing research
title: Research methods
description: Pick the method that answers your question. Then use the smallest study that will do.
spot: research/research-methods
reading-time: auto
:::

::: key-points
- Start with the question, not the method
- Watch what people do. It’s often not what they say
- Small studies find problems. They don’t give you percentages
:::

## A map of methods

What people say is often not what they do.[^nwhich]

<MethodMap />

## Six to know

::: cards 2 heads plain
### Interview {message-circle}
Talk about what they did last time, and why.

*45 to 60 minutes each*

### Visit {map-pin}
Watch real work, where it happens. You’ll see the sticky notes.

*Half a day each*

### Usability test {mouse-pointer-click}
Give them a goal, not instructions. Then keep quiet.

*30 to 60 minutes each*

### Card sort {layers}
They group topics in a way that makes sense to them.

*20 minutes each*

### Survey {clipboard-list}
Counts a problem you already know. The public? Check the rules first[^cfr]

*5 minutes each*

### Score sheet {gauge}
SUS after a test. NASA-TLX for hard or risky tasks.

*2 minutes each*
:::

## How many people?

::: numbers
- 5 | For each usability test | Then fix it, and test again[^n5]
- 15 | For a card sort | After that, you learn little more[^ncard]
- 40 | To measure something | For most studies with numbers[^nq]
:::

## Small numbers aren’t percentages

::: do
<ExampleCard text="4 of 5 looked under “Contact us” first" />

Say how many people.
:::
::: dont
<ExampleCard text="80% of users can’t find their address" />

Turn five people into a statistic.
:::

## Better together

One method shows you what. Another shows you why.

::: pairs First | Then
- Analytics: half of people leave on page 3 | Usability test: they don’t have the form it asks for
- Interviews: some people renew by post | Survey: how many, and who
- Expert review: the button is hard to see | Usability test: does it stop anyone?
:::

## Make it work for everyone

::: everyone
- {keyboard} Check the tool before you pick the method | Some card sort and survey tools don’t work with a keyboard or a screen reader[^keyboard]
- {smartphone} Let people use their own device | It has their settings, and they know how it works
- {timer} Don’t race people | Using a screen reader can take longer. That isn’t failing
- {message-circle} Offer another way to take part | Read a survey out loud, or sort cards on a table
:::

## Sources

::: related aside
- /hcd/research
- /hcd/conducting-interviews
- [System Usability Scale](app:/tools/sus) {research/system-usability-scale}: Ten questions, one score.
- [Heuristic evaluation](app:/tools/heuristic-evaluation) {research/heuristic-evaluation}: Review a design against known rules.
:::

[^nwhich]: Nielsen Norman Group, "When to Use Which User-Experience Research Methods".
  https://www.nngroup.com/articles/which-ux-research-methods/
  {accessed 2026-12-30}
[^cfr]: Code of Federal Regulations, "5 CFR 1320.3: Definitions".
  https://www.ecfr.gov/current/title-5/chapter-III/subchapter-B/part-1320/section-1320.3
  {accessed 2026-12-30}
[^n5]: Nielsen Norman Group, "Why You Only Need to Test with 5 Users".
  https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
  {accessed 2026-12-30}
[^ncard]: Nielsen Norman Group, "Card Sorting: How Many Users to Test".
  https://www.nngroup.com/articles/card-sorting-how-many-users-to-test/
  {accessed 2026-12-30}
[^nq]: Nielsen Norman Group, "How Many Participants for Quantitative Usability Studies: A Summary of Sample-Size Recommendations".
  https://www.nngroup.com/articles/summary-quant-sample-sizes/
  {accessed 2026-12-30}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
