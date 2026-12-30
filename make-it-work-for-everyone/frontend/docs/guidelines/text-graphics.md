::: hero
eyebrow: Guideline · Accessibility
title: Text in graphics
description: Words inside a picture can’t be read aloud, resized, searched or translated. Use real text, and describe the rest.
spot: guidelines/text-graphics
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- If it’s words, make it text
- Text over a photo needs something solid behind it
- Every meaningful picture has a text version
:::

## Real text or a picture?

Six common cases.

::: cards 3
### A banner with a headline | *Real text*
<GraphicKind kind="banner" />
Put HTML text over the picture

### A logo | Picture
<GraphicKind kind="logo" />
Logos are exempt.[^imgtext] The alt text is the name

### A chart | Both
<GraphicKind kind="chart" />
Labels as SVG text, plus a summary or table

### A screenshot | Picture
<GraphicKind kind="screenshot" />
Fine for showing an interface. Explain the point beside it

### A scanned document | *Real text*
<GraphicKind kind="scan" />
Type it out, or recognize the text and check it

### A quote card | *Real text*
<GraphicKind kind="quote" />
Style it with CSS
:::

## The same banner, twice

They look alike. Only one works for everyone.

::: compare
### A picture of words | fail
<OpenHouse />

- {speech} A screen reader hears nothing
- {zoom-in} Blurs when zoomed
- {search-x} Search can’t find it
- {languages} Can’t be translated

### Real text on a picture | pass
<OpenHouse />

- {speech} Read aloud
- {zoom-in} Sharp at any size
- {search} Found in search
- {languages} Translates with the page
:::

## Words over a photo

The brightest part of the photo decides, not the average.[^contrast]

::: cards 3
### On the photo | fail
<PhotoText />

### Dark layer | pass
<PhotoText behind="layer" />

### Solid panel | pass
<PhotoText behind="panel" />
:::

## What to write for each one

Say what the picture is for, not what it looks like.[^nontx] [^alt]

| Picture | Write | Example |
| --- | --- | --- |
| Photo that adds something | What matters in it | “Two inspectors checking a bridge joint” |
| Logo | The name | “Agency” |
| Icon in a button | What the button does | “Search” |
| Chart | The finding, with the numbers nearby | “Visits doubled in spring. Table below.” |
| Diagram | A short name, with the steps in text | “How a report is approved” |
| Decoration | Nothing: `alt=""` | Screen readers skip it |

## Text inside an SVG

SVG can hold real text, so it stays sharp and searchable.

```html
<svg role="img" aria-labelledby="t" viewBox="0 0 320 180">
  <title id="t">Visits doubled in spring</title>
  <text x="16" y="32">Spring: 240 visits</text>
</svg>
```

## Make it work for everyone

::: everyone
- {volume-2} Skip “picture of” | Screen readers already say that it’s an image[^alt]
- {languages} Write it in the page’s language | When you translate the page, translate the picture’s words too
- {zoom-in} Let the banner grow | People can make text bigger. The picture behind it should stretch[^resize]
- {eye} Zoom in on every picture | Use SVG, or an image twice the size, so it stays sharp
:::

## Before you ship

::: checklist Text in graphics checklist
- [ ] No headlines or instructions inside pictures
- [ ] Text over photos passes on the brightest part
- [ ] Every meaningful picture has alt text
- [ ] Decorative pictures have empty alt text
- [ ] Charts have a summary or a table
- [ ] It still makes sense with pictures turned off
:::

## Sources

::: related aside
- [Alt text generator](app:/tools/alt-text-generator) {tools/alt-text-generator}: Suggest alt text you can edit.
- [Color contrast](/guidelines/color-contrast) {guidelines/color-contrast}: Text people can read, in both themes.
- [Typography](/typography)
- [Multimedia and animation](/guidelines/multimedia-animation)
:::

[^imgtext]: W3C, WCAG 2.2, "Understanding 1.4.5: Images of Text".
  https://www.w3.org/WAI/WCAG22/Understanding/images-of-text
  {accessed 2026-12-29}
[^nontx]: W3C, WCAG 2.2, "Understanding 1.1.1: Non-text Content".
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-content
  {accessed 2026-12-29}
[^contrast]: W3C, WCAG 2.2, "Understanding 1.4.3: Contrast (Minimum)".
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
  {accessed 2026-12-29}
[^alt]: W3C, "Images Tutorial".
  https://www.w3.org/WAI/tutorials/images/
  {accessed 2026-12-29}
[^resize]: W3C, "Understanding SC 1.4.4: Resize Text".
  https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
  {accessed 2026-12-30}
