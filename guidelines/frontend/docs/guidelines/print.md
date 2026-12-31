::: hero
eyebrow: Guideline
title: Print and PDF
description: People still print, save and mail things. Make sure the page works when it leaves the screen.
spot: guidelines/print
reading-time: auto
:::

::: key-points
- Leave out anything you can’t use on paper
- Write out web addresses
- Try it in black and white
:::

## Web page, printout or PDF?

::: cards 3 tiles
### Web page {app-window}
Almost always. It fits any screen, and it’s easier to keep up to date

### Printed web page {printer}
They need to sign it, post it or carry it

### PDF {file-text}
It must look exactly the same everywhere, like an official certificate
:::

## Anatomy of a printed page

::: annotated A permit, printed on paper
<PrintedPage />

1. Who, and when: Paper gets old. The date says how old
2. Column names on every page: So page 2 still makes sense
3. The whole web address: Nobody can click paper
4. A page number, out of how many: So they know if one is missing
:::

## Leave it off, or keep it

::: cards 2 heads checks
### Leave off {eye-off}
- Menus, search and buttons
- Pop-ups and chat
- Big blocks of color

### Keep {printer}
- The title, and who it’s from
- Every row, even the ones hidden behind “Show more”
- What each color means, in words[^color]
:::

## Where pages break

You can ask the browser to keep things together.[^breaks]

::: do
<PageBreak />

Keep a heading with what follows it, and a row in one piece.
:::
::: dont
<PageBreak bad />

Leave a heading alone at the bottom, or cut a row in half.
:::

## Set it up once

These styles only apply to paper.

```css
@media print {
  @page { margin: 0.75in; }
  nav, button, .chat { display: none; }
  h2, h3 { break-after: avoid; }
  tr, figure { break-inside: avoid; }
  .status { print-color-adjust: exact; }
}
```

::: facts
- @page | The paper’s margins and size[^page]
- break-inside | Keeps a row or picture in one piece[^breaks]
- print-color-adjust | Asks the browser to keep a background color it would normally drop[^adjust]
:::

## If it has to be a PDF

Fix the original document. Fixing the PDF afterwards takes much longer.

::: rows If it has to be a PDF
- {heading} Use real headings and lists | They become the PDF’s structure
- {image} Describe the pictures | In the original, before you export
- {type} Give it a title and a language | Screen readers say both
- {arrow-up-down} Check the reading order | Columns and side boxes often come out wrong
- {link} Offer a web page, too | Say what the file is: “Deck rules (PDF, 2 pages)”
:::

## Make it work for everyone

::: everyone
- {file-text} Tag the PDF | Headings, lists and tables need real structure, not only big text
- {zoom-in} Offer large print | Say how to ask for it
- {palette} Don’t rely on color | Many printers are black and white[^color]
- {hand} Offer another way | Not everyone has a printer, or can hold a page
:::

## Before you ship

::: checklist Print and PDF checklist
- [ ] You’ve printed it on real paper
- [ ] It makes sense in black and white
- [ ] Every link shows its address
- [ ] Page 2 makes sense on its own
- [ ] No row is cut in half
- [ ] The PDF has headings, a title and a language
:::

## Sources

::: related aside
- /guidelines/email
- /patterns/data-display
- /typography
- /accessibility
:::

[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^breaks]: MDN Web Docs, "break-inside".
  https://developer.mozilla.org/en-US/docs/Web/CSS/break-inside
  {accessed 2026-12-30}
[^page]: MDN Web Docs, "@page".
  https://developer.mozilla.org/en-US/docs/Web/CSS/@page
  {accessed 2026-12-30}
[^adjust]: MDN Web Docs, "print-color-adjust".
  https://developer.mozilla.org/en-US/docs/Web/CSS/print-color-adjust
  {accessed 2026-12-30}
