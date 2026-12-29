# Timeline generator

Six layouts, a preview screen readers can read, and exports that need nothing else installed. Address: `/tools/timeline-generator`.

![Timeline generator](../screenshots/timeline-generator.png)

## Do you need this?

Run this from the root of `cautious-lamp`:

```bash
ls frontend/src/utils/timelineTheme.js
```

- **The file is there:** you already have this. Stop here. Copying again would undo any later work on these files, including the style guide.
- **No such file:** carry on.

Then check your copy is new enough:

```bash
ls frontend/src/router/searchIndex.js
```

If that file is missing, update from `main` first (see [the overview](../README.md#which-route)).

## What changes

| Area | Change |
| --- | --- |
| Layouts | Vertical, alternating, horizontal, date rail, milestones and compact. All become one column on phones. |
| Fixed | The "Check" and "Location" icons showed a calendar. The connecting line stopped short under long events. |
| Accessibility | The preview is a real list with headings and dates. It used to be one image that hid every event. |
| Exports | React and Vue files carry their own styles and icons, and the SVG draws every layout. Files can be downloaded as well as copied. |
| Editor | Reorder, duplicate and collapse events, start over with undo, and preview at three widths. Errors show only after you leave a field. |

## Steps

Work on a new branch, from the root of `cautious-lamp`, with this repo cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/tools/timeline-generator/frontend .
```

**2. Review.** If your team has edited these files, this shows what the copy replaced:

```bash
git diff
```

**3. Test this tool, then everything:**

```bash
(cd frontend && npx vitest run tests/timelineGenerator.test.js)
```

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Try it.** Start the app and open `/tools/timeline-generator`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

- Pick the **Milestones** layout, then **Phone** in the preview.
- Download the React export. It has no Tailwind classes or icon font.

There are no new packages, and the route already exists.

## What's in here

Paths are inside `frontend/`.

| Path | What it is |
| --- | --- |
| `src/views/TimelineGenerator.vue` | The page |
| `src/components/timeline/TimelineRender.vue` | The preview |
| `src/utils/timelineTheme.js` | One set of markup, styles and icons for the preview and every export |
| `src/utils/timelineExport.js` | The React, Vue and SVG exports |
| `tests/` | Tests |
