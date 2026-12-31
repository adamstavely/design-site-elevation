::: hero
eyebrow: Guideline
title: Classification and CUI markings
description: Show people what they’re looking at, on every screen, before they share it.
spot: guidelines/markings
reading-time: auto
:::

::: key-points
- Mark it in words, in the same place every time
- The highest marking on the page wins
- Ask your security office before you design
:::

## Two systems, two sets of rules

::: cards 2 heads
### CUI {lock} | neutral: Controlled
Not classified, but still protected. Things like personal records or contract details.

Use only the markings in the National Archives’ CUI Registry.[^cfr]

### Classified {shield} | neutral: Classified
Could harm national security. Lives only on systems approved for it.

Has its own rules for marking screens, email and web pages.[^electronic]
:::

::: warning Your security office decides the markings
This page is about showing them clearly. It doesn’t tell you how to mark something. Every example here is made up.
:::

## Anatomy of a marked screen

::: annotated A case file with CUI on it
<MarkedScreen />

1. A banner at the top: Agencies can use one to warn that a system holds CUI.[^banners] Keep it there when they scroll
2. A label on each item: For lists, where some items are marked and some aren’t
3. A mark on each paragraph: Optional for CUI, and helpful when a page is mixed[^handbook]
4. Who controls it: Required on CUI documents, so people know who to ask[^cfr]
:::

## The banner

::: do
<MarkingBanner words="CUI" />

Say it in words, in the same place on every page.
:::
::: dont
<MarkingBanner />

Use color alone, or an icon people have to guess.
:::

::: facts
- Where | Top of the screen, above your menu. Repeat it at the bottom if your agency does[^handbook]
- How big | One line. Tall enough to read, not so tall it covers the work
- Color | The one for its level, below. If your agency has its own, use that
- When people scroll | It stays put
- Close button | None. It can’t be hidden
:::

## Colors for each marking

These follow the colors of the government’s printed labels.[^astro] Purple is for CUI.[^faq]

```markings Colors for each marking
unclassified | UNCLASSIFIED | Green | Not classified. That doesn’t always mean public
cui | CUI | Purple | Not classified, but still protected
confidential | CONFIDENTIAL | Blue | The lowest classified level
secret | SECRET | Red | The middle classified level
top-secret | TOP SECRET | Orange | The highest classified level
sci | TOP SECRET//SCI | Yellow | Top Secret, with extra limits on who can see it
```

::: info Black words on orange and yellow
White is too hard to read on them. And keep the colors the same in dark mode: people know them by sight.
:::

These are samples. Nothing on this page is classified.

## When a page is mixed

The page usually takes the highest marking of anything on it.

<MixedPage />

## Before it leaves

Printing, exporting and emailing are where markings get lost.

::: beside
<ExampleCard title="Export this case?" text="The file has CUI in it. Every page will be marked, and we’ll record who exported it." wide :actions="['Export', 'Cancel']" />

- Say what’s in it before they press the button
- Put the marking on every page, not only the first[^handbook]
- Leave private details out of the file name
- Offer a version without the marked parts
:::

## Only on the right system

A label doesn’t protect anything by itself. Never build a “classified” option into a system that isn’t approved for it.

::: rows Only on the right system
- {server-off} Not approved? Don’t ask | Tell people not to type it here, right beside the box
- {message-square-warning} Someone typed it anyway | Say who to call. Don’t ask them to delete it: security needs to know
- {image-off} Screenshots and test data | Use made-up people and made-up records
:::

## Make it work for everyone

::: everyone
- {type} Say it in words | Never by color alone[^color]
- {volume-2} Let screen readers find it | Make the banner its own named region, and the first thing on the page
- {zoom-in} Keep it at 200% | The words wrap. They never cut off
- {text-quote} Read out paragraph marks | “CUI”, not a stray letter in brackets
:::

## Before you ship

::: checklist Markings checklist
- [ ] Your security office has seen it
- [ ] The marking is on every screen, and stays when you scroll
- [ ] It’s in words, with good contrast
- [ ] Prints, exports and emails are marked, too
- [ ] There’s a number to call if something’s in the wrong place
- [ ] Every example and screenshot is made up
:::

## Sources

::: related aside
- /guidelines/privacy
- /guidelines/print
- /guidelines/email
- /guidelines/color-contrast
:::

[^cfr]: Cornell Law School, Legal Information Institute, "32 CFR 2002.20, Marking".
  https://www.law.cornell.edu/cfr/text/32/2002.20
  {accessed 2026-12-30}
[^electronic]: Cornell Law School, Legal Information Institute, "32 CFR 2001.23, Classification marking in the electronic environment".
  https://www.law.cornell.edu/cfr/text/32/2001.23
  {accessed 2026-12-30}
[^banners]: National Archives, "CUI Notice 2020-06".
  https://webarchive.library.unt.edu/web/20201218004358/https://www.archives.gov/files/cui/documents/cui-notice-2020-6.pdf
  {accessed 2026-12-30}
[^handbook]: National Archives, "Marking Controlled Unclassified Information, version 1.1".
  https://www.archives.gov/files/cui/documents/20161206-cui-marking-handbook-v1-1-20190524.pdf
  {accessed 2026-12-30}
[^astro]: U.S. Space Force, Astro UX Design System, "Classification markings".
  https://www.astrouxds.com/components/classification-markings/
  {accessed 2026-12-30}
[^faq]: National Archives, "CUI Frequently Asked Questions".
  https://www.archives.gov/cui/faqs
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
