# Photosensitivity analysis

Fixes the tool at `/tools/photosensitivity`, which checks videos for flashing
that can trigger seizures. It misses some today and says the video "appears
safe". One patch, one pull request.

It still uses [EA's IRIS](https://github.com/electronicarts/IRIS), exactly as
EA ships it. The fixes are in our own code around it, so you can keep taking
EA's updates.

![Results beside the video](screenshots/results.png)

## What changes

| Today | After |
| --- | --- |
| Flashing in a screen recording with an uneven frame rate passes | Caught |
| Flashing over part of a large screen passes, such as a banner on a 1080p screen | Caught |
| Dim flashing over 40 to 70% of the screen passes | Caught |
| Stripes that fill the screen can pass. A stripe result fails the video, even when it's wrong. | Every stripe pattern we tried is flagged. It asks for a review and never fails a video. |
| "69 failures" means 69 frames, with no times | A list of times, and a player that jumps to each one |
| Results appear below the upload form | The video replaces the form, and the results appear beside it |
| A pass says the video "appears safe" | A pass says nothing was found, and that this isn't proof |
| An unreadable file shows server paths | It says the file couldn't be read, and what to try |

### The page

It's one place that changes, not a longer page.

| Step | What's there |
| --- | --- |
| **1. Upload** | The same form as today |
| **2. Checking** | The form goes. The video appears, paused, with the progress and a Cancel button beside it. |
| **3. Results** | They take the progress's place. **Check another video** goes back to step 1. |

![Checking](screenshots/checking.png)

### The player

- It plays the file from the person's own computer. The server still deletes its copy after the check.
- **It never starts by itself,** because the video can trigger a seizure. Choosing a time only moves to it. It plays at quarter speed, without sound. Please keep it that way.
- Browsers can't play some files, such as AVI. The times still show.

## Add it

It needs `cautious-lamp` `main` at `758416f` or later, and works before or
after [the style guide](../../docs/STYLE_GUIDE.md). Work on a new branch, from
the root of `cautious-lamp`, with this repo cloned next to it.

**1. Apply the patch:**

```bash
git apply --3way ../design-site-elevation/tools/photosensitivity/photosensitivity.patch
```

**2. Run the tests:**

```bash
npm test --workspace backend -- src/photosensitivity
```

```bash
npm test --workspace frontend
```

**3. Build the server image and check it against videos with known answers:**

```bash
docker build -f backend/Dockerfile -t cautious-lamp-backend .
```

```bash
backend/docker/smoke-test.sh cautious-lamp-backend
```

Every line should start with `ok`.

**4. Deploy the backend and the frontend together.** The new page needs the
times the new backend sends.

### Before you deploy

- **The server now needs FFmpeg.** The Docker image includes it. If you run the backend another way, install FFmpeg 5 or later, or set `FFMPEG_PATH`. Without it, the page says the tool isn't available.
- **Checks take longer.** A one-minute 1080p video took 47 seconds on a laptop. Checks still stop after 10 minutes (`IRIS_TIMEOUT_MS`), so about 12 minutes of video at that speed. On a server with spare cores, raise `IRIS_WINDOWS_AT_ONCE` (default 2).
- **Some videos that passed before will now fail.** That's the point, but tell the people who use it.

## What's in the patch

| File | What it does |
| --- | --- |
| `backend/src/photosensitivity/video-analysis.ts` | **New.** Prepares the video for IRIS and works out the times |
| `backend/src/photosensitivity/` (the rest) | Small edits to use it, plain messages, and tests |
| `backend/Dockerfile` | Adds FFmpeg |
| `backend/docker/smoke-test.sh` | Seven videos with known answers |
| `frontend/src/components/FlashPlayer.vue`, `FlashResults.vue` | **New.** The player, and the results beside it |
| `frontend/src/views/PhotosensitivityAnalysis.vue` | The three steps |
| `frontend/src/utils/flashTimes.js`, `frontend/tests/flashPlayer.test.js` | **New.** Times in words, and tests |
| `docs/`, `backend/.env.example` | How it works, and the two new settings |

The API only gains two fields in `summary`: `events` (the times) and
`durationSeconds`. A video with only stripes is now a `warning`, not a `failure`.

## Updating IRIS

1. Change `IRIS_COMMIT` in `backend/Dockerfile`.
2. Repeat step 3 above.

If every line is `ok`, the new version is safe to use.

We tried EA's December 2026 release (`6b901de`). It needed no code changes and
gave the same flash results. It raises fewer false alarms about stripes, but
missed 6 of the 12 stripe patterns we tried, so the patch stays on the version you have.

## What it still can't do

- **Prove a video is safe.** IRIS doesn't certify anything, and neither does this.
- **Judge stripes well.** Faint stripes and scrolling text can be flagged. Someone has to look.
- **Catch every flash right at the size limit.** One can fall between two of the areas it checks.
- **Check a live page.** It needs a recording.

## Verified

On a clean copy of `758416f`, following the steps above:

- The backend (878) and frontend (649) tests, the style, icon and component checks, the frontend build and the Docker image all pass.
- The patch also applies cleanly after the style guide patch. The screenshots show that version.
- About 50 test videos gave the right answer for flashing, in MP4, MOV, WebM and AVI. Stills of eight pages of the site and three recordings of scrolling through it raised no false alarms.
- The page was used in Chrome with the real analyzer: upload, cancel, results, player and an unreadable file. An automated accessibility check found nothing while checking or on the results, and it fits a phone.

Not tried: a real product recording, Safari or Firefox, a screen reader, or a deployed server.
