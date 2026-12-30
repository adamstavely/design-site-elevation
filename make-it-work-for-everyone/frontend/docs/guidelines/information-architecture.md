::: hero
eyebrow: Guideline · Structure
title: Information architecture
description: Group and name things the way people think of them, so they can find what they need without knowing how we’re organized.
spot: guidelines/information-architecture
reading-time: auto
:::

::: key-points
- Group by what people are trying to do, not by our departments
- Use the words people use
- Test the structure before you design any screens
:::

## The same content, sorted twice

One follows our org chart. The other follows what people came to do.

::: groups By department | fail People have to know who does what
- Facilities Division: Form FD-12, Badge office, Floor plans
- Travel Branch: Form TB-4, Vouchers, Rates
- IT Services: Tickets, Badge readers, Form IT-9
:::

::: groups By task | pass People find it by what they need
- Visit an office: Get a visitor badge, Find a room, Office hours
- Take a trip: Request travel, Get paid back, Daily rates
- Get help: Report a problem, Track a request, Contact us
:::

## Ways to group

Pick one per level. Mixing them makes a menu hard to scan.

| By | Good for | Example |
| --- | --- | --- |
| Task | Things people do | Request travel, Get a badge |
| Topic | Things people read about | Safety, Pay, Benefits |
| Audience | Only when people know which one they are | New staff, Managers |
| Time | News, events, records | 2026, 2025 |
| A to Z | Known names | Glossary, Staff list |

## Name things well

::: do
<ExampleLines :lines="['Get a visitor badge', 'Daily travel rates']" kind="item" />

Use a plain word for what’s inside. Start with a verb for a task.
:::
::: dont
<ExampleLines :lines="['FD-12', 'Resource Hub']" kind="item" />

Use form numbers, internal names or clever ones.
:::

## Five steps, in order

From a pile of content to a structure that works.

::: rows Five steps, in order
1. List what you have | Every page and feature, with who uses it and when it was last changed. Remove what nobody needs. | Content list
2. Learn how people group it | Ask people to sort topics into groups and name them. Plan for about 15 people.[^cards] | Card sort
3. Draft the structure | Three to seven groups at the top. Go wide before you go deep. | Site map
4. Test it without a design | Can people find things from the names alone? Fix the names first, then the groups. | Tree test
5. Keep it tidy | Give every section an owner. Check it when you add something new. | Review
:::

## Make it work for everyone

::: everyone
- {users} Sort cards with all kinds of people | Include people with disabilities, and people reading in a second language
- {volume-2} Try it by listening | Can someone find their way with only the headings and links read out?[^relations]
- {languages} Call each thing one name | The same words in the menu, the title and the link[^ident]
- {search} Let people search | Long menus are tiring by keyboard. Search skips them[^multi]
:::

## Before you ship

::: checklist Information architecture checklist
- [ ] Three to seven groups at the top
- [ ] Every group name makes sense without its contents[^heads]
- [ ] Nothing is grouped by department
- [ ] Each thing has one home, and two ways to reach it[^multi]
- [ ] Tested with people who don’t work on it
- [ ] Every section has an owner
:::

## Sources

::: related aside
- [Content organization and navigation](/guidelines/content-organization-navigation)
- [Research methods](app:/hcd/research-methods) {research/research-methods}: Learn from the people you serve.
- [Metadata and SEO](/guidelines/metadata-seo)
- [Navigation patterns](app:/patterns/navigation) {patterns/pattern-navigation-overview}: Menus, breadcrumbs and tabs.
:::

[^cards]: Nielsen Norman Group, "Card Sorting: How Many Users to Test".
  https://www.nngroup.com/articles/card-sorting-how-many-users-to-test/
  {accessed 2026-12-29}
[^multi]: W3C, WCAG 2.2, "Understanding 2.4.5: Multiple Ways".
  https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways
  {accessed 2026-12-29}
[^heads]: W3C, WCAG 2.2, "Understanding 2.4.6: Headings and Labels".
  https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels
  {accessed 2026-12-29}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^ident]: W3C, "Understanding SC 3.2.4: Consistent Identification".
  https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html
  {accessed 2026-12-30}
