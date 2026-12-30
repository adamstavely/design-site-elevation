# Make it work for everyone

Every page of guidance now has the same accessibility section, with the same
name, in the same place. It replaces "Say it out loud", "Say it out loud too",
"With a keyboard", "Make it work for the person" and "Start with the people
it's hardest for". What those sections said is still there.

![The section on the Data display page](screenshots/guidelines-site.png)

## Do these first

Apply these in order. They change the same files, and this comes last:

1. [The style guide](../docs/STYLE_GUIDE.md)
2. [Getting started](../getting-started/README.md)
3. [Guidelines](../guidelines/README.md)
4. [AI](../ai/README.md)
5. [HCD](../hcd/README.md)
6. [Patterns](../patterns/README.md)

**If you copy one of those folders again later, do these steps again.** It would
put back pages without the section.

## Steps

Run these from the root of `cautious-lamp`, on a new branch, with this repo
cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/make-it-work-for-everyone/frontend .
```

**2. Connect them.** This adds one line, for the app's new part:

```bash
git apply ../design-site-elevation/make-it-work-for-everyone/wiring.patch
```

**3. Update the Data viz guides.** This adds the section to the five guides, and
teaches the app's Markdown pages the `everyone` block:

```bash
git apply ../design-site-elevation/make-it-work-for-everyone/data-viz.patch
```

If you did steps 1 and 2 before December 31, 2026, do step 1 again, skip step 2,
and do step 3.

**4. Check:**

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:icons --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend && npm run docs:build --prefix frontend
```

There are no new packages.

## Which pages have it

| Section | Pages |
| --- | --- |
| Guidelines | 14: Colors, Typography, Spacing, Shadows, Voice and tone, Terminal interfaces, and eight guides |
| AI | All 11 |
| HCD | All 7 |
| Patterns | All 13 |
| Data viz | All 5 guides: charts, types of dashboards, dashboard patterns, design process and tradeoffs |
| Getting started → Foundations | 5: Atomic design, Building trust, Responsiveness, Usability, Writing and content |

**Pages without it, on purpose:** Accessibility, Color contrast, Focus, Flashing,
and Keyboard and gestures. Each one is all about this already. Overview pages
don't have it either.

**Still to do:** pages that haven't been redesigned yet, like Buttons, Forms and
Cards. Add it when they are.

## How to write one

There's one design, built two ways:

| Where | Use |
| --- | --- |
| Any Markdown page | The `everyone` block |
| Vue pages in the app | The `EveryoneSection` component |

In Markdown, use the `everyone` block, just before the checklist (or
before Sources if there isn't one):

```markdown
## Make it work for everyone

::: everyone
- {volume-2} Name the table | A caption says what it is before the first row
- {keyboard} Scroll it without a mouse | People need to be able to Tab to a box that scrolls
- {hand} Say which row a button is for | “Edit Harbor market”, not ten buttons called “Edit”
:::
```

In Vue, use `EveryoneSection`. It has the title built in:

```vue
<EveryoneSection :items="everyone" />
```

- Three to five things to do
- Say what's special about this page, not rules that belong on every page
- Code or a table can go under the block

Tests in `frontend/tests/guideBlocks.test.js` and `everyoneBlock.test.js` fail if a
Markdown guide leaves the section out, renames it or builds it another way.

**The design boards are older than this section.** Where they differ, follow the code.

**Then do [Anatomy of](../anatomy-of/README.md).** It names the parts of things the same way on every page.
