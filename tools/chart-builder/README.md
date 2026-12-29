# Chart builder

Data survives a chart type change, layouts are drawn correctly, exports match the screen. Address: `/tools/chart-builder`.

![Chart builder](../screenshots/chart-builder.png)

## Do you need this?

Run this from the root of `cautious-lamp`:

```bash
ls frontend/src/utils/chartBuilderData.js
```

- **The file is there:** you already have this. Stop here. Copying again would undo any later work on these files, including the style guide.
- **No such file:** carry on.

Then check your copy is new enough:

```bash
ls frontend/src/components/ui/UiAnnounce.vue
```

If that file is missing, update from `main` first (see [the overview](../README.md#which-route)).

## What changes

| Area | Change |
| --- | --- |
| Data | Changing the chart type keeps your data and title. When a type needs data of another shape, a notice says so. |
| Data | In charts with several series, adding, removing or renaming a point applies to every series, so values stay lined up. |
| Layouts | Waterfall bars float from the running total. Sankey columns follow the links. The gauge draws its target and shows the real value. |
| Layouts | Scatter and bubble charts take X, Y and size for each point. |
| Exports | PNG, PDF, PowerPoint and Word exports keep the chart's colors, and the data table covers every chart type. |
| Accessibility | Point shapes, dashes, patterns and value labels are really drawn. Chart colors are checked at 3:1 and text at 4.5:1. |
| Accessibility | "Export with accessibility warnings?" opens in the app's own dialog instead of the browser's. |
| Removed | The "Disable auto-update" and "Icon labels" options, which did nothing. |

## Steps

Work on a new branch, from the root of `cautious-lamp`, with this repo cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/tools/chart-builder/frontend .
```

**2. Add the confirmation dialog to `App.vue`.** Don't skip this: without it, exporting a chart that has warnings does nothing.

```bash
git apply ../design-site-elevation/tools/chart-builder/wiring.patch
```

If your `App.vue` already has `<ConfirmHost />`, skip it. If the patch doesn't apply, add these by hand:

| Where in `src/App.vue` | Add |
| --- | --- |
| Just above `<Toast />` | `<ConfirmHost />` |
| With the other imports | `import ConfirmHost from './components/ConfirmHost.vue';` |

**3. Review.** If your team has edited these files, this shows what the copy replaced:

```bash
git diff
```

**4. Test this tool, then everything:**

```bash
(cd frontend && npx vitest run tests/chartBuilderFunctional.test.js tests/confirmHost.test.js)
```

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**5. Try it.** Start the app and open `/tools/chart-builder`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

- Pick **Bar**, change a value, then pick **Pie**. Your value is still there.
- Leave the summary empty and select **PNG**. A dialog asks before it exports.

There are no new packages, and the route already exists.

## What's in here

Paths are inside `frontend/`.

| Path | What it is |
| --- | --- |
| `src/views/ChartBuilder.vue` | The page |
| `src/utils/chartBuilderData.js` | The data and layout logic |
| `src/composables/useChartTheme.js` | Chart colors for light and dark |
| `src/components/ConfirmHost.vue`, `src/composables/useConfirm.js` | The confirmation dialog |
| `src/utils/focusAfterRemoval.js` | Keeps keyboard focus in place when a row is removed |
| `tests/` | Tests for the chart builder and the dialog |
