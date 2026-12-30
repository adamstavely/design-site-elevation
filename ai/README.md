# Artificial intelligence section

New layouts for the 11 AI guideline pages, as finished Markdown, with the
chosen design board for each one.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with
[the style guide](../docs/STYLE_GUIDE.md) and then
[the Guidelines section](../guidelines/README.md) applied. The order matters:
these pages use the Guidelines section's blocks, and add to them.

**If you copy the Guidelines folder again later, do these steps again.** It
would put back the older blocks.

## The pages

Addresses are on the documentation site (VitePress).

| Page | Address | Board | File in `frontend/docs/ai/` |
| --- | --- | --- | --- |
| Designing for generative AI | `/guidelines/ai/designing-for-generative-ai` | [Board](artboards/designing-for-generative-ai.png) | `designing-for-generative-ai.md` |
| Designing for agentic experiences | `/guidelines/ai/designing-for-agentic-experiences` | [Board](artboards/designing-for-agentic-experiences.png) | `designing-for-agentic-experiences.md` |
| Designing for MCP UI | `/guidelines/ai/designing-for-mcp-ui` | [Board](artboards/designing-for-mcp-ui.png) | `designing-for-mcp-ui.md` |
| Human-machine teaming | `/guidelines/ai/human-machine-teaming` | [Board](artboards/human-machine-teaming.png) | `human-machine-teaming.md` |
| Agent roles and mental models | `/guidelines/ai/agent-roles-mental-models` | [Board](artboards/agent-roles-mental-models.png) | `agent-roles-mental-models.md` |
| Identity and persona | `/guidelines/ai/identity-persona` | [Board](artboards/identity-persona.png) | `identity-persona.md` |
| Content and microcopy | `/guidelines/ai/content-microcopy` | [Board](artboards/content-microcopy.png) | `content-microcopy.md` |
| Memory and personalization | `/guidelines/ai/memory-personalization` | [Board](artboards/memory-personalization.png) | `memory-personalization.md` |
| Feedback and observability | `/guidelines/ai/feedback-observability` | [Board](artboards/feedback-observability.png) | `feedback-observability.md` |
| Safe exploration | `/guidelines/ai/safe-exploration` | [Board](artboards/safe-exploration.png) | `safe-exploration.md` |
| Fallback and error states | `/guidelines/ai/fallback-error-states` | [Board](artboards/fallback-error-states.png) | `fallback-error-states.md` |

The section's overview page is in the app, at `/ai`. See
[the overview pages](../overview-pages/README.md).

**Where a board and the code differ, follow the code.** The code uses the site's
own components and the [page frame](../guidelines/README.md#the-page-frame) from
the Guidelines section.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files.** This replaces the 11 pages, four of the blocks' files,
the docs README and one test, and adds the pictures:

```bash
cp -R ../design-site-elevation/ai/frontend .
```

**2. Connect them.** This adds 11 icons, and puts the pages in order in the side
menu, with their proper names:

```bash
git apply --3way ../design-site-elevation/ai/wiring.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it**, at `http://localhost:5175/guidelines/ai/designing-for-generative-ai`:

```bash
npm run docs:dev --prefix frontend
```

There are no new packages.

## What's new for writers

Pages are Markdown only: no HTML layout, classes or styles. The new blocks are
listed with the others in [`frontend/docs/README.md`](frontend/docs/README.md):

- `flow`, `lanes`, `depths`, `facts`, `beliefs` and `message`
- `cards` with the icon beside the title, or with a badge as the title
- `rows` with icons, and `swaps words` for wording to avoid and to use
- Badges in a color, like `:badge[success: Easy]`

The example screens are Vue components in
`docs/.vitepress/theme/design-blocks/demos/`, built only from the design
system's tokens and icons.

**One Guidelines page changes slightly.** Do and don't cards now start their words
at the same height, which moves one card on Spacing by a few pixels.

## Before you publish

- **Read the examples.** The travel, permit and report assistants are made up,
  and so are their numbers and times.
- **Check the rules that change.** The MCP and federal policy pages cite their
  sources, read on December 29, 2026. Both can change.
- **Decide how people get here.** The app's own AI menu still opens its old
  pages, and nothing publishes the documentation site yet.

## Accessibility

- An automated scan (axe, WCAG 2.2 AA) finds no problems in the pages, in light
  and dark, at desktop and phone widths and at 320px. It didn't cover the site's
  own top bar and menus.
- The example screens are pictures, so each one has a text description. Their
  buttons can't be pressed or reached with the keyboard.
- Who does what (`lanes`) is a real table, with row and column headings.
- It hasn't been tested with a screen reader yet.

## Verified

Applied with the steps above to a clean copy of `main` (`758416f`) with the style
guide, Getting started and Guidelines sections: all 740 tests, the style, icon
and component checks, and the docs build pass. The files and the patch also apply
cleanly without the Getting started section.
