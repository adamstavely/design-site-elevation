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
git apply --3way ../design-site-elevation/make-it-work-for-everyone/wiring.patch
```

**3. Check:**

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
| Getting started → Foundations | 5: Atomic design, Building trust, Responsiveness, Usability, Writing and content |

The Data viz section's charts page has the section too, in plain Markdown.

**Pages without it, on purpose:** Accessibility, Color contrast, Focus, Flashing,
and Keyboard and gestures. Each one is all about this already. Overview pages
don't have it either.

**Still to do:** pages that haven't been redesigned yet, like Buttons, Forms and
Cards. Add it when they are.

## How to write one

On the guidelines site, use the `everyone` block, just before the checklist (or
before Sources if there isn't one):

```markdown
## Make it work for everyone

::: everyone
- {volume-2} Name the table | A caption says what it is before the first row
- {keyboard} Scroll it without a mouse | People need to be able to Tab to a box that scrolls
- {hand} Say which row a button is for | “Edit Harbor market”, not ten buttons called “Edit”
:::
```

In the app, use `EveryoneSection`. It has the title built in:

```vue
<EveryoneSection :items="everyone" />
```

- Three to five things to do
- Say what's special about this page, not rules that belong on every page
- Code or a table can go under the block

A test in `frontend/tests/guideBlocks.test.js` fails if a guidance page leaves
the section out, renames it or builds it another way.

**The design boards are older than this section.** Where they differ, follow the code.
