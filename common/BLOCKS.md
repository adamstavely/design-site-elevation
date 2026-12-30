# Writing with the blocks

Every page is still Markdown. These blocks add the design. See them in use in the sample pages, in [`frontend/tests/fixtures/examples/`](frontend/tests/fixtures/examples).

Container blocks open with `::: name` and close with `:::`. Fenced blocks
use a code fence with the block's name as its language.

## Page

### Hero

The first thing on the page (after YAML frontmatter, if any). Every line is
optional except, in practice, `title` or a `# Title` straight after it.

```md
::: hero
eyebrow: Foundations · Guideline
title: Colors
description: Semantic colour tokens for every surface, text and state.
spot: foundations/colors
status: Stable
badges: WCAG 2.2 AA, Figma
updated: 2026-12-12
owner: Design systems team
reading-time: auto
grid: on
:::
```

| Setting | |
| --- | --- |
| `spot` | An illustration from `src/assets/illustrations/spot`, as `folder/name`. |
| `status` | `Stable`, `Beta`, `Experimental`, `Deprecated` or `Draft` pick a colour; anything else is neutral. |
| `badges` | Comma-separated chips. |
| `updated` | `YYYY-MM-DD`, shown as "12 Dec 2026". |
| `reading-time` | `auto` counts the page at 200 words a minute, leaving out code; or a number of minutes; leave it out to hide it. Shown with a stopwatch icon. |
| `grid` | `off` hides the blueprint grid. |

## Guidance

### Callouts

```md
::: tip Optional title
Text, in Markdown.
:::
```

`tip`, `note`, `caution`, `danger` and `accessibility`. VitePress's `info`
and `warning` also work (as note and caution).

Any callout can take one of the app’s icons in place of its own: `::: info {life-buoy} Not everyone can upload`.

### Do and don't

```md
::: do
![A form error with an icon and a message](img/error.png)

Pair colour with an icon or words.
:::
::: dont
Use red or green alone.
:::
```

Put them next to each other and they pair up side by side. An image first
becomes the card's picture. A title after the name (`::: do Say what happens`)
shows beside the mark.

### Key points

```md
::: key-points
- Pick a colour by its job, never its hue
- Body text needs 4.5:1
:::
```

### Questions to ask in order

Numbered, with what to do for each answer beside it.

```md
::: questions Before you add a question
1. Do we need it to do the job? | Yes: go on | No: don’t ask
2. Do we already have it? | Yes: show it, and let them fix it | No: go on
:::
```

### Steps

```md
::: steps
1. Body text: 4.5:1.
2. Large text: 3:1.
:::
```

### Which one to use

```md
::: choose What changes when someone picks an option?
- A different view of the same thing -> Tabs
- A setting, applied straight away -> [Segmented control](/components/segmented)
:::
```

### Checklist

```md
::: checklist Before you ship
- [ ] It says why the area is empty
- [ ] It has one primary action
:::
```

Ticks are saved in the reader's browser, per page and title.

### Questions and answers

```md
::: faq
### Can I put tabs inside tabs? {nesting}
Avoid it. Answers are Markdown.

### How many tabs is too many?
If the labels don't fit on one line…
:::
```

Each `###` is a question; `{topic}` is optional. Readers can expand all, mark
an answer helpful and copy a link to it.

## Components

### Live preview

````md
```preview
<UiButton variant="primary">Save</UiButton>
```
````

Shows the real component in light and dark, with its code. ```` ```preview single ````
shows one stage. Any component registered in the theme can be used.

### Anatomy

````md
::: anatomy
```preview
<UiButton variant="primary" icon="plus">New project</UiButton>
```
1. Container: 6px corners, 32px tall
2. Icon {.ui-button-icon}: Optional, before the label
3. Label {.ui-button-icon + span}: A verb in sentence case
:::
````

Each part is outlined and numbered on the component. A part is found by
`data-part="<name>"` inside the preview, or by the CSS selector in `{…}`.
`Container` (or `Root`) is the component itself.

### Keyboard

```md
::: keys
Tab         | Moves focus into the tabs
Left Right  | Moves to the previous or next tab | In the tab list
Ctrl+K      | Opens search
:::
```

Keys, action and (optional) when, separated by `|`. Spaces separate
alternative keys; `+` joins a combination. Arrows and modifiers get symbols.

### Code tabs

````md
::: code-tabs
```vue
<UiTabs v-model="tab">…</UiTabs>
```
```html
<div role="tablist">…</div>
```
:::
````

The reader's choice of language is remembered across the site.

### Migration

````md
```migrate 3.0 "Pill tabs move to the segmented control"
- <UiTabs variant="pill" v-model="view">
+ <UiSegmented v-model="view">
> Affects anyone using pill tabs.
```
````

The version, then a title. `-` and `+` lines are compared and what changed
is highlighted. `>` lines are notes.

## Tokens

### Swatches

````md
```swatches
accent accent-hover accent-text
status-success-fg status-danger-fg
```
````

Token names without `--tc-`. Values are read from the live CSS.

### Token table

````md
```tokens status
```
````

or list tokens yourself:

````md
```tokens
accent-text text-primary text-muted
```
````

Colours show light and dark values and their contrast on `surface-base`
(pass ✓, large text only ◐, fail ✕). Groups: `accent`, `text`, `status`,
`surface`, `chart`, `radius`, `shadow`.

### Contrast checker

````md
```tool contrast-checker
text: accent-text
background: surface
```
````

Readers can type a token or a colour, and switch themes.

### Motion

````md
```motion card-hover
duration: 200ms
easing: ease-out
label: Card lift on hover
```
````

Presets: `card-hover`, `fade-in`, `slide-in`, `skeleton`. Paused by default
for readers who ask for reduced motion.

## Media

### Captioned image

```md
![A card with a focus ring](img/card.png "Focus is as clear as hover")
```

A title after the image makes it a figure with a caption that opens larger
on click. Without a title it stays a plain image.

### Before and after

```md
::: before-after The same report page
![Before: "No data." alone](img/before.png)
![After: a heading, a reason and one action](img/after.png)
:::
```

### In the wild

```md
::: in-the-wild
![Reports](img/reports.png "Names the next step in the button")
![Search](img/search.png "Echoes the search")
:::
```

### Downloads

```md
::: downloads
- [Empty state templates](https://www.figma.com/…) {Updated May 2026}
- [Spot illustrations](files/spots.zip) {2.4 MB}
:::
```

The kind (Figma, PDF, ZIP, SVG…) and the action come from the link.

## Linking and citing

### Classification and CUI markings

Each marking as a banner, with its color and what it means. The color's code and contrast fill themselves in.

````md
```markings Colors for each marking
cui | CUI | Purple | Not classified, but still protected
secret | SECRET | Red | The middle classified level
```
````

The names are `unclassified`, `cui`, `confidential`, `secret`, `top-secret` and `sci`. To use your agency's own colors, change
the `--md-mark-…` values in `guide-blocks.css`.

### Small additions to other blocks

| Write | What it does |
| --- | --- |
| `### Please act \| open` in `::: tabs` | Starts on that tab |
| `::: tabs checks Name` | A check before each list item |
| `::: cards 2 heads figures` | A first line of bold text becomes a large number |
| `::: story times Name` | Lengths of time, with what people feel, what to do and a small picture |

### Related pages

```md
::: related
- /components/tabs
- /patterns/empty-states
:::
```

Title, description and illustration come from each page's own hero.

### Glossary terms

```md
Every pair of colours has a [[contrast ratio]].
Use [[contrast ratio|the ratio]] for different words.
```

Terms live in `.vitepress/glossary.js`. Unknown terms are left as plain
words, with a warning in the build.

### Badges

```md
## Reordering :badge[Beta]
The `closable` prop :since[3.1] adds a close button.
`variant="pill"` :deprecated[Use the segmented control]
```

Badges in headings stay out of the heading's link and the page outline.

### Citations

```md
Body text needs 4.5:1.[^wcag]

[^wcag]: W3C, Understanding WCAG 2.2: 1.4.3 Contrast (Minimum).
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  {quoted, accessed 2026-12-01}
```

Citations are numbered in the order they're defined and listed under a
**Sources** heading at the end of the page. `{quoted}` or `{adapted}` says
how the source was used.
