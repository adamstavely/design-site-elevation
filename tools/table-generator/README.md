# Table generator

The exported React table shows and sorts data the same way as the preview. Address: `/tools/table-generator`.

![Table generator](../screenshots/table-generator.png)

## Do you need this?

Run this from the root of `cautious-lamp`:

```bash
grep -c "Item 10" frontend/tests/tableReactExport.test.js
```

- **1 or more:** you already have this. Stop here. Copying again would undo any later work on these files, including the style guide.
- **0, or no such file:** carry on.

Then check your copy is new enough:

```bash
ls frontend/src/components/ui/UiAnnounce.vue
```

If that file is missing, update from `main` first (see [the overview](../README.md#which-route)).

## What changes

| Area | Change |
| --- | --- |
| Exports | In the React file, "false", "no" and "0" now show as No. They used to show as Yes. |
| Exports | Text with numbers sorts naturally: "Item 2" comes before "Item 10". Yes/No columns sort by meaning. |

## Steps

Work on a new branch, from the root of `cautious-lamp`, with this repo cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/tools/table-generator/frontend .
```

**2. Review.** If your team has edited these files, this shows what the copy replaced:

```bash
git diff
```

**3. Test this tool, then everything:**

```bash
(cd frontend && npx vitest run tests/tableReactExport.test.js)
```

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Try it.** Start the app and open `/tools/table-generator`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

- Add a boolean column, type "false" in a cell and copy the React export. The code includes `toBool` and `compareValues`.

There are no new packages, and the route already exists.

## What's in here

Paths are inside `frontend/`.

| Path | What it is |
| --- | --- |
| `src/views/TableGenerator.vue` | The page |
| `src/utils/tableExport.js` | The exports. **This is where the fix is.** |
| `src/utils/focusAfterRemoval.js` | Keeps keyboard focus in place when a row is removed |
| `tests/` | Runs the exported React table and checks it |
