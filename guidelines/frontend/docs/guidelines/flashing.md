::: hero
eyebrow: Guideline · Accessibility
title: Flashing
description: Flashing light can trigger seizures. Keep it off screens, and check any video you didn’t make yourself.
spot: guidelines/flashing
badges: WCAG 2.2 A
reading-time: auto
:::

::: key-points
- Never flash anything more than three times in a second
- Red flashes and large areas are the most dangerous
- Test video before you publish it, not after
:::

## Is it safe to publish?

Four questions. Stop at the first answer that says so.

::: rows Is it safe to publish?
1. Does anything flash, flicker or strobe? | Look at videos, GIFs, transitions and loaders. | Yes: go to 2 | No: it’s safe
2. More than three times in any second? | Slow the video down, or step through it. | Yes: go to 3 | No: it’s safe
3. Can you remove or slow it? | Most flashing is decoration. | Yes: do that, then start again | No: go to 4
4. Does it pass the photosensitivity check? | The tool measures brightness, area and red. | Yes: it’s safe | No: don’t publish it
:::

## The three-flash rule

No more than three flashes in any one second.[^flash] Simplest of all is none.[^flash3]

<FlashTimeline :count="3" />

<FlashTimeline :count="6" />

## What counts as a flash

These are the general limits. A video check measures them for you.[^flash]

::: numbers
- 10% | Change in brightness | Or more, there and back, when the darker side is below 80% brightness
- 341×256 | Pixels on a 1024×768 screen | Flashing smaller than about this in total is below the limit
- Red | Saturated red | Flashing to or from it has its own, stricter limit
:::

## Check a video

The photosensitivity tool looks for flashes and red flashes, frame by frame.

::: try [Check a video](app:/tools/photosensitivity) {scan-search}
<VideoCheck />
:::

## Use this instead

Most flashing is there to get attention. These do it safely.

::: swaps
- {bell} A blinking alert | A color, an icon and a sentence
- {loader-circle} A strobing loader | A slow spinner, or a progress bar
- {circle-check} A flash when something saves | A message that fades in once
- {text-cursor-input} A blinking cursor or caret | The browser’s own caret
- {clapperboard} Fast cuts in a video | Slower cuts, or a still with a play button
:::

## If it can’t be avoided

::: warning A warning isn’t a fix
A seizure can start before someone finishes reading, and WCAG has no exception for a warning. Edit the video, or leave it out.
:::

## Before you ship

::: checklist Flashing checklist
- [ ] Nothing flashes more than three times a second
- [ ] No red flashes
- [ ] Videos and animated images are checked
- [ ] Anything moving for over five seconds can be paused[^pause]
- [ ] Autoplay is off for video you haven’t checked
- [ ] Reduced motion is respected
:::

## Sources

::: related aside
- [Multimedia and animation](/guidelines/multimedia-animation)
- [Photosensitivity analysis](app:/tools/photosensitivity) {guidelines/flashing}: Check a video for flashes.
- [Accessibility](/accessibility)
- [Color contrast](/guidelines/color-contrast) {guidelines/color-contrast}: Text people can read, in both themes.
:::

[^flash]: W3C, WCAG 2.2, "Understanding 2.3.1: Three Flashes or Below Threshold".
  https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold
  {accessed 2026-12-29}
[^flash3]: W3C, WCAG 2.2, "Understanding 2.3.2: Three Flashes".
  https://www.w3.org/WAI/WCAG22/Understanding/three-flashes
  {accessed 2026-12-29}
[^pause]: W3C, WCAG 2.2, "Understanding 2.2.2: Pause, Stop, Hide".
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
  {accessed 2026-12-29}
