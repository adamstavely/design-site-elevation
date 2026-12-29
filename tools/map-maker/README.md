# Map maker

Import data, four map types, any country's regions, and one US region, division or state. Address: `/tools/map-maker`.

![Map maker](../screenshots/map-maker.png)

## Do you need this?

Run this from the root of `cautious-lamp`:

```bash
ls frontend/tests/mapUsFocus.test.js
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
| Data | Paste or upload a CSV or TSV. A match report lists names it couldn't place and suggests fixes. |
| Map types | Bubble and dot maps join shaded and flow maps. |
| Color | Sequential and diverging scales, with equal, quantile or custom classes. "No data" is hatched. |
| Places | The world, continents, US states, US counties, and the regions of 169 countries. |
| Places | **Focus** shows one US Census region, division or state. Selecting a state opens its counties. |
| Accessibility | The map is one tab stop with arrow keys, bubble categories have shapes as well as colors, and a **Table** tab shows the same data. |

## Steps

Work on a new branch, from the root of `cautious-lamp`, with this repo cloned next to it.

**1. Copy the files:**

```bash
cp -R ../design-site-elevation/tools/map-maker/frontend .
```

**2. Review.** If your team has edited these files, this shows what the copy replaced:

```bash
git diff
```

**3. Test this tool, then everything:**

```bash
(cd frontend && npx vitest run tests/mapCsv.test.js tests/mapMatch.test.js tests/mapScales.test.js tests/mapUsFocus.test.js)
```

```bash
npm test --prefix frontend
```

```bash
npm run check:styles --prefix frontend && npm run check:sfc --prefix frontend && npm run build --prefix frontend
```

**4. Try it.** Start the app and open `/tools/map-maker`:

```bash
VITE_USE_MOCKS=true npm run dev --prefix frontend
```

- Set **Geographic area** to **US states**, then **Focus** to **West**.
- Select a state. Its counties open, and **Back** returns to the West.

There are no new packages, and the route already exists.

## What's in here

Paths are inside `frontend/`.

| Path | What it is |
| --- | --- |
| `src/views/MapMaker.vue` | The page |
| `src/components/maps/` | The map types, import, match report and row editor |
| `src/utils/map*.js`, `csv.js`, `regionMatch.js` | Import, matching, scales and areas |
| `src/utils/focusAfterRemoval.js` | Keeps keyboard focus in place when a row is removed |
| `public/maps/` | The map shapes (5.2 MB, loaded only when needed). Its README lists the sources. |
| `scripts/build-map-data.mjs` | Rebuilds public/maps/. You don't need to run it. |
| `tests/` | Import, matching, scales and US focus |
