# Artificial intelligence

The AI overview page in the app, and 12 Markdown pages on the guidance site.

**Do [Page not found](../not-found/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

| Page | Address | Board | File |
| --- | --- | --- | --- |
| AI overview, in the app | `/ai` | [Board](artboards/overview.png) | `src/views/AI.vue` |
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
| AI safety and quality | `/guidelines/ai/ai-safety-quality` | [Board](artboards/ai-safety-quality.png) | `ai-safety-quality.md` |
| Fallback and error states | `/guidelines/ai/fallback-error-states` | [Board](artboards/fallback-error-states.png) | `fallback-error-states.md` |

The Markdown files are in `frontend/docs/ai/`.

**Where a board and the code differ, follow the code.**

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces 12 pages, and adds AI safety and quality and the pictures.

```bash
cp -R ../design-site-elevation/ai/frontend .
```

**2. Connect them.** This puts the pages in order in the side menu, with their proper names. It also puts AI safety and quality in the app's menu and search.

```bash
git apply --3way ../design-site-elevation/ai/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** It's at `http://localhost:5175/guidelines/ai/designing-for-generative-ai`:

```bash
npm run docs:dev --prefix frontend
```

## Before you publish

- **Ask your security team to read AI safety and quality.** It covers tricks hidden in text, and what not to paste into AI tools.
- **Read the examples.** The travel, permit and report assistants are made up,
  and so are their numbers and times.
- **Check the rules that change.** The MCP and federal policy pages cite their
  sources, read on December 29, 2026. Both can change.
- **Decide how people get here.** The app's own AI menu still opens its old
  pages, and nothing publishes the documentation site yet.

## AI safety and quality, in the app too

The app has its own copy at `/guidelines/ai/ai-safety-quality`, in `frontend/public/docs/ai/ai-safety-quality.md`. It's
words only: the app's Markdown reader can't show the guidance site's pictures. **When you change one copy, change the other.**

## Accessibility

- The example screens are pictures, so each one has a text description. Their buttons can't be pressed or reached with the keyboard.
- [Tested with an automated scan](../README.md#accessibility), but not with a screen reader yet.
