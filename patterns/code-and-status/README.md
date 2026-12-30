# Code patterns and Pattern status

New layouts for the six code patterns and the status page, as finished code, with
the chosen design boards. Also a fifth status: **Sunsetting**.

## Do these first

It needs `cautious-lamp` `main` at `758416f` or later, with everything up to
[The Data viz guides' new layout](../../data-viz-guides/README.md) applied, in the
order the [main README](../../README.md) lists.

**If you copy one of those folders again later, do these steps again.**

## The pages

All seven are Vue pages in the app:

| Page | Address | Board |
| --- | --- | --- |
| Form validation | `/patterns/form-validation` | [Board](artboards/code-patterns.png) |
| Accessible modal | `/patterns/accessible-modal` | The same layout |
| Sortable data table | `/patterns/sortable-data-table` | The same layout |
| Login form | `/patterns/login-form` | The same layout |
| Responsive navigation | `/patterns/responsive-navigation` | The same layout |
| Toast notification | `/patterns/toast-notification` | The same layout |
| Pattern status | `/patterns/status` | [Board](artboards/pattern-status.png) |

**Where a board and the code differ, follow the code.** Two differences you'll see:

- Status labels have no icon in the code. The [style guide](../../docs/STYLE_GUIDE.md) says labels are text only.
- Pattern names come from the patterns library, so they show as they're saved there.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/patterns/code-and-status/frontend .
```

This replaces the two pages, the code they show and two tests. Everything else is new.

**2. Connect them:**

```bash
git apply --3way ../design-site-elevation/patterns/code-and-status/wiring.patch
```

This adds Sunsetting to the server, the SDK, the MCP server, the docs and the app,
and makes small changes to shared components.

**3. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

```bash
npm test --prefix backend -- design-system patterns-library component-scaffolding system-health
```

There are no new packages.

## The five statuses

| Status | What it means |
| --- | --- |
| Production ready | Use it. It's finished and tested |
| In progress | Try it, but expect changes |
| Planned | Not built yet |
| Sunsetting | It still works. Don't start using it, and plan your move |
| Deprecated | Don't use it. Switch to something else |

- Patterns and components share the list, so components can be Sunsetting too.
- **Release the server and the app together.** An older server rejects Sunsetting.
- Nothing changes status by itself. Everything keeps the status it has now.
- System health counts Sunsetting on its own. It doesn't change the health score.
- Planned is now gray, not blue, so it doesn't look like In progress.

## Pattern status is read only

People can search, filter and sort, but not change anything. Statuses are
changed on Content management, as before. Patterns to avoid have their own section,
and aren't counted.

## Shared pieces

| Piece | What's new |
| --- | --- |
| `UiCodeTabs` | One code block, with a tab for each language |
| `UiCodeText` | Colors tag names and strings in code |
| `UiCodeBlock` | `full` shows all of the code, wrapped |
| `UiDisclosure` | Can show an icon, and a note on the right |
| `UiCite` | `again` is for a source that's used more than once on a page |
| `PageAside` | Wide content no longer stretches the page on phones |
| `components/patterns/` | The anatomy, the moments, the pictures and the status parts |

To change what a code pattern page says, edit `frontend/src/data/patternPages.js`.
To change its code, edit `frontend/src/data/patternSnippets.js`. If a change to the
code affects the numbered picture, change both.

## The code people copy changed too

- **Form validation:** the message is now above the box, not below it.
- **Responsive navigation:** Escape now goes back to the button that opened the list.

## Accessibility

- An automated scan (axe, WCAG 2.2 AA) finds no problems on the seven pages, in light
  and dark, at desktop and phone widths, and in light at 320px.
- The example screens are pictures. Each has a text description, and nothing in
  them can be pressed or reached with the keyboard.
- **It hasn't been tested with a screen reader yet.** "They hear" on the code patterns is
  what the code should make a screen reader say, and the words vary between them.
  Listen to each one before you publish.

## Verified

The steps were tried on a clean copy with every section above in place. The style,
icon and component checks, the build and the server tests for these areas pass. So do
the frontend tests, except four that fail with or without this: in `phoneShell`,
`sessionReplay` and `workspaceDetailLateResponses`.
