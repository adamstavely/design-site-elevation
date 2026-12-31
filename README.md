# Design site elevation

New designs for the design system site, as finished code. **Each section of the site has one folder, with everything you
need to change that section.**

## Start here

**1. Update your copy of `cautious-lamp`** to `main`, at commit `758416f` or later:

```bash
git merge-base --is-ancestor 758416f HEAD 2>/dev/null && echo "Ready" || echo "Update to main first"
```

**2. Clone this repo next to it**, from the root of `cautious-lamp`:

```bash
git clone https://github.com/adamstavely/design-site-elevation ../design-site-elevation
```

**3. Do the folders in this order.** One pull request for each. Open a folder's guide and follow its steps.

| | Folder | What's in it |
| --- | --- | --- |
| 1 | [Shared parts](common/README.md) | The style guide, shared components and Markdown blocks |
| 2 | [Getting started](getting-started/README.md) | 19 pages |
| 3 | [Guidelines](guidelines/README.md) | 26 pages |
| 4 | [Page not found](not-found/README.md) | One page, for every missing address |
| 5 | [Artificial intelligence](ai/README.md) | Overview and 12 pages |
| 6 | [Human-centered design](hcd/README.md) | Overview, 8 pages, the Laws of UX and 2 study tools |
| 7 | [Patterns](patterns/README.md) | Overview, 16 pages, 6 code patterns and Pattern status |
| 8 | [Components](components/README.md) | Overview, the component page template, Component status and Loupe |
| 9 | [Data visualization](data-viz/README.md) | Overview and 5 guides, with cheatsheets to download |
| 10 | [Tools](tools/README.md) | Overview, the Plain-language checker, 3 references, and work on the tools themselves |
| 11 | [Design tokens](design-tokens/README.md) | Overview |
| 12 | [Design assets](design-assets/README.md) | Overview |
| 13 | [Review](review/README.md) | Overview |
| 14 | [Homepage](home/README.md) | The homepage |

**The order matters.** Later folders build on earlier ones. The homepage is the exception: add it any time after Shared parts.

**4. Then finish up:**

- [Move Accessibility](getting-started/MOVE_ACCESSIBILITY.md) into Getting started.
- [Remove 19 old pages](common/REMOVE_PAGES.md).

## What's in a folder

| | |
| --- | --- |
| `README.md` | The pages, the steps, and what to check before you publish |
| `artboards/` | The chosen design for each page |
| `frontend/` | The code, laid out exactly where it goes in the app |
| `changes.patch` | Small edits to files that sections share, like menus and search |

Anything that more than one section uses is in [`common/`](common/README.md).

**Copying replaces files.** If you've changed any of them since `758416f`, look at `git diff` afterwards and put your changes back.

**Where a board and the code differ, follow the code.** The boards simplify some controls, and some are older than the final heroes and headings.

## Still to do in the app

- **Loupe doesn't fully work without a mouse.** [What to fix](components/LOUPE_KEYBOARD.md).
- **The data tools' new layout** and the **gradient generator** are boards and guides, with no code yet. [See Tools](tools/README.md#work-on-the-tools-themselves).

## Accessibility

An automated scan (axe, WCAG 2.2 AA) found no problems on the redesigned pages, in light and dark, on desktop and phone
widths and at 320 pixels. It didn't cover the guidance site's own top bar and menus. **Nothing has been tested with a screen
reader yet.** Do that before you publish.

## If you started with the older folders

This repo used to have a folder for each piece of work, such as `anatomy-of/` and `dashboard-guides/`. The final code is the
same. If you've already added some of it, don't apply these patches on top. Finish with
[the older folders](https://github.com/adamstavely/design-site-elevation/tree/bab1dc3), or start again from `main`.
