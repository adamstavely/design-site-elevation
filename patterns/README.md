# Patterns

The Patterns overview, six code patterns and Pattern status in the app, and 16 Markdown pages on the guidance site.

**Do [Human-centered design](../hcd/README.md) first.** The [main guide](../README.md) has the full order.

## The pages

**On the guidance site**, in Markdown:

| Page | Address | Board | File in `frontend/docs/patterns/` |
| --- | --- | --- | --- |
| Layout patterns | `/guidelines/patterns/layout` | [Board](artboards/layout.png) | `layout.md` (new) |
| Navigation patterns | `/guidelines/patterns/navigation` | [Board](artboards/navigation.png) | `navigation.md` |
| Data display patterns | `/guidelines/patterns/data-display` | [Board](artboards/data-display.png) | `data-display.md` |
| Search and filtering | `/guidelines/patterns/search-filtering` | [Board](artboards/search-filtering.png) | `search-filtering.md` (new) |
| Form patterns | `/guidelines/patterns/forms` | [Board](artboards/forms.png) | `forms.md` (new) |
| File upload | `/guidelines/patterns/file-upload` | [Board](artboards/file-upload.png) | `file-upload.md` (new) |
| Feedback patterns | `/guidelines/patterns/feedback` | [Board](artboards/feedback.png) | `feedback.md` (new) |
| Delete and undo | `/guidelines/patterns/delete-undo` | [Board](artboards/delete-undo.png) | `delete-undo.md` (new) |
| Notification patterns | `/guidelines/patterns/notifications` | [Board](artboards/notifications.png) | `notifications.md` (new) |
| Empty and loading states | `/guidelines/patterns/empty-loading-states` | [Board](artboards/empty-loading-states.png) | `empty-loading-states.md` |
| Error handling | `/guidelines/patterns/error-handling` | [Board](artboards/error-handling.png) | `error-handling.md` |
| Introducing new features | `/guidelines/patterns/new-features-experiences` | [Board](artboards/new-features-experiences.png) | `new-features-experiences.md` |
| Agent-oriented onboarding | `/guidelines/patterns/agent-oriented-onboarding` | [Board](artboards/agent-oriented-onboarding.png) | `agent-oriented-onboarding.md` |
| AI thinking states | `/guidelines/patterns/ai-thinking-states` | [Board](artboards/ai-thinking-states.png) | `ai-thinking-states.md` |
| AI timeouts and disengagement | `/guidelines/patterns/ai-disengagement-timeout-error` | [Board](artboards/ai-disengagement-timeout-error.png) | `ai-disengagement-timeout-error.md` |
| Multi-agent orchestration | `/guidelines/patterns/multi-agent-orchestration` | [Board](artboards/multi-agent-orchestration.png) | `multi-agent-orchestration.md` |

**In the app**, in Vue:

| Page | Address | Board |
| --- | --- | --- |
| Patterns overview | `/patterns` | [Board](artboards/overview.png) |
| Form validation | `/patterns/form-validation` | [Board](artboards/code-patterns.png) |
| Accessible modal | `/patterns/accessible-modal` | The same layout |
| Sortable data table | `/patterns/sortable-data-table` | The same layout |
| Login form | `/patterns/login-form` | The same layout |
| Responsive navigation | `/patterns/responsive-navigation` | The same layout |
| Toast notification | `/patterns/toast-notification` | The same layout |
| Pattern status | `/patterns/status` | [Board](artboards/pattern-status.png) |

**Where a board and the code differ, follow the code.** Status labels have no icon in the code, because the [style guide](../common/STYLE_GUIDE.md) says labels are text only.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo cloned next to it.

**1. Copy the files.** This replaces the pages that already exist and adds the rest.

```bash
cp -R ../design-site-elevation/patterns/frontend .
```

**2. Connect them.** This puts the pages in the side menu, and updates one test. It also adds the app's addresses, menu and search for the three new patterns.

```bash
git apply --3way ../design-site-elevation/patterns/changes.patch
```

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

**4. Look at it.** It's at `http://localhost:5175/guidelines/patterns/layout`:

```bash
npm run docs:dev --prefix frontend
```

The code patterns are in the app, at `/patterns`.

## The five statuses

| Status | What it means |
| --- | --- |
| Production ready | Use it. It's finished and tested |
| In progress | Try it, but expect changes |
| Planned | Not built yet |
| Sunsetting | It still works. Don't start using it, and plan your move |
| Deprecated | Don't use it. Switch to something else |

- Patterns and components share the list. **Sunsetting** is new, and comes with [the shared parts](../common/README.md).
- **Release the server and the app together.** An older server rejects Sunsetting.
- Pattern status is read only. Statuses are changed on Content management, as before.

## Change something later

| To change | Edit, in `frontend/src/` |
| --- | --- |
| What a code pattern page says | `data/patternPages.js` |
| Its code | `data/patternSnippets.js`. If the change affects the numbered picture, change both |

## Where Data display stops and Data viz starts

| Page | What it covers |
| --- | --- |
| Data display patterns | Records: tables, lists and cards |
| The Data viz section | Choosing and designing charts, dashboards, and the chart, map, timeline and table tools |

## The three new patterns, in the app too

Search and filtering, File upload, and Delete and undo have copies in the app, at `/patterns/search-filtering` and so on. They're
in `frontend/public/docs/patterns/`, and they're words only: the app's Markdown reader can't show the guidance site's
pictures. **When you change one copy, change the other.**

## Before you publish

- **Ask your records people to read Delete and undo.** Federal records can't be deleted without an approved schedule.
- **Decide what happens to the app's own pages.** The app still has older versions of
  these at `/patterns/layout`, `/patterns/forms` and so on, and its menu still opens them.
- **Some numbers are rules of thumb, with no source.** They are "about seven" pages or
  questions, "at least five seconds" for a toast, and "three or more levels" for
  breadcrumbs. The times on AI timeouts and AI thinking states
  are suggestions too, unless they have a number beside them. Anything with a source has a number that links to it.
- **Read the examples.** The permits, fees and businesses in the pictures are made up.
- **Listen to each code pattern with a screen reader.** "They hear" is what the code should make it say, and the words vary.
