# Align the app with the style guide

One patch brings the app's tokens, shared components, pages and docs into line
with the style guide. **Apply this first**: the new homepage and the Markdown
blocks are built on it.

The two documents it follows are in [`source/`](source/): the
[style guide](source/style-guide.html) and the
[design system guidance](source/design-system-guidance.md). They were written
for another product, so use them for the rules, not for the sample content.
Read the style guide as code: it needs files that aren't here to display.

## Steps

Run everything from the root of `cautious-lamp`, on a new branch off `main`.
The patch was made against commit `758416f`.

**1. Get this repo**, next to the app:

```bash
git clone https://github.com/adamstavely/design-site-elevation ../design-site-elevation
```

**2. Apply the patch:**

```bash
git apply --3way ../design-site-elevation/app/style-guide-alignment.patch
```

**3. Install.** It adds one package, the Inter font (`@fontsource-variable/inter`):

```bash
npm install
```

**4. Run the checks:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**5. Look at it**, with sample data and no sign-in:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

**6. Commit**, then add [the homepage](HOMEPAGE.md) and [the Markdown blocks](INTEGRATION.md), in either order.

## What stays the same

These were decided. Don't change them to match the style guide.

- **Heroes.** Every page's hero, and the homepage's, keeps its approved look:
  colors, type, grid and illustration. **Their buttons are the standard ones.**
  In the app this is
  `.hero-look` (`src/style.css` and `src/styles/tokens.css`). In the guidance
  site the values are set inside `DocHero.vue`. **One exception:** the blue
  heroes' background and border are the same tokens as every other blue card
  (`--tc-accent-subtle` and `--app-accent-border`), so the blues always match.
- **The page background is white.** The guide's blue-gray is only for panels.

## The rules

| Topic | Rule |
| --- | --- |
| Primary button | Navy, `bg-action`. One per section. |
| Accent blue | Only for what is selected, current or focused. Never a button. |
| Links | `text-link` |
| Buttons | Never pill-shaped, in heroes too. One size: 32px tall, 12px sides, 6px corners, 14px medium text. An icon for the verb; only Cancel and quiet buttons go without. |
| Code blocks | Dark in both themes, everywhere. Use `UiCodeBlock`; for one it can't draw, `bg-codeblock` with `text-codeblock-ink`. |
| Type | Inter. 11, 12, 13, 14 (body), 16 (card titles), 20 (sections), 24 and 32px. Nothing heavier than semibold. |
| Case | Sentence case. No capitals for labels. |
| Corners | 4 marks, 6 buttons, 8 fields, 9 menus and callouts, 12 cards and dialogs |
| Layers | Named (`z-modal`, `z-toast`…), never numbers |
| Status | `UiPill`, text only |
| Loading | A skeleton after 300ms (`UiLoading`). A spinner only for an action in progress. |
| Messages | Success is a toast. Errors stay until they are closed or fixed. |
| Forms | A field is checked when someone leaves it and on submit, never while they type. `UiInput`, `UiSelect` and `UiTextarea` do this for any field inside a `<form>`: set `required`, `type`, `min` or `pattern`, and pass `error` for anything only the page knows. |
| Dialogs | A click outside closes them, unless something was typed or a one-time password is showing |

`npm run check:styles` enforces the type sizes, weights, case, layers and raw
colors. The full list of token and component names is in the app's
`frontend/RESKIN_GUIDE.md`, which the patch updates.

`UiChip` is now `UiPill`. The patch renames every use; rename it in any branch
you merge later.

## Where we differ from the guide on purpose

| Ours | Why |
| --- | --- |
| Heroes and the white page | Approved designs, above. |
| Dark mode | The guide has light values only. Ours are worked out from them and checked for contrast. |
| Darker outlines on fields and on the selected segment | The guide's border is too faint for a control, which needs 3:1. |
| Darker blue for text on the accent tint | The accent is 4.1:1 there. Text needs 4.5:1. |

## The starter Button and colors

The patch also changes what the backend publishes: the Button is navy, its
quiet variant is called `ghost`, and it has a `danger` variant. The old name
`tertiary` still works and gives ghost. `color.primary` is now `#1d3557` and
`color.secondary` is the accent, `#0073e6`.

**This only reaches a new, empty database.** The backend writes these values
once. Where it has already run, change the Button and the two colors through
the API or the token pages, and tell the teams that use them first: their
buttons change color.

## Left as it is

- **Navigation, page headers and the "More actions" menu.** These differ from the guide, and the decision is to leave them.
- **The top bar and side navigation on the design boards** in `artboards/`. They are simplified sketches. Where a board and the app differ, follow the app.
