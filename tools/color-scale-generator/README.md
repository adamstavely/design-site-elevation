# Color scale generator

Scales meet the contrast they promise and keep your colors, with a Power BI export. Address: `/tools/color-scale`.

![Color scale generator](../screenshots/color-scale-generator.png)

## Do you need this?

Run this from the root of `cautious-lamp`:

```bash
ls frontend/src/utils/colourScale.js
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
| Color | Steps meet the target contrast. Asking for 4.5 used to give 4.49 for some colors. |
| Color | A single base color appears in its own scale. Diverging scales use every color you add. Qualitative scales keep your colors exactly. |
| Color | Color difference uses CIEDE2000, and ratios are no longer rounded up past a pass mark. |
| Exports | New: a Power BI report theme. |
| Accessibility | The color picker is a proper dialog: Escape closes it, focus returns to where you were, and it fits short screens. |

## Steps

Work on a new branch, from the root of `cautious-lamp`, with this repo cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/tools/color-scale-generator/frontend .
```

**2. Review.** If your team has edited these files, this shows what the copy replaced:

```bash
git diff
```

**3. Test this tool, then everything:**

```bash
(cd frontend && npx vitest run tests/colorScaleMaths.test.js tests/powerBiTheme.test.js)
```

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Try it.** Start the app and open `/tools/color-scale`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

- Select **Export Power BI theme**. A file downloads.
- Open the color picker, then press Escape.

There are no new packages, and the route already exists.

## What's in here

Paths are inside `frontend/`.

| Path | What it is |
| --- | --- |
| `src/views/ColorScaleGenerator.vue` | The page |
| `src/utils/colourScale.js`, `colourCompare.js` | The color math |
| `src/utils/powerBiTheme.js` | The Power BI export |
| `src/components/ColorPicker.vue`, `src/utils/colorPickerAnchor.js` | The color picker. **Shared**: the contrast checker, color converter, gradient generator and icon library use it too, and work with it unchanged. |
| `src/utils/focusAfterRemoval.js` | Keeps keyboard focus in place when a row is removed |
| `tests/` | Tests for the math and the Power BI file |
