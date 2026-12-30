::: hero
eyebrow: Guideline · Accessibility
title: Multimedia and animation
description: Video, audio and movement can explain things words can’t. Make sure everyone gets them, and anyone can stop them.
spot: guidelines/multimedia-animation
badges: WCAG 2.2 AA
reading-time: auto
:::

::: key-points
- Captions on every video, checked by a person
- Nothing plays sound on its own
- Movement has a reason, and stops when people ask it to
:::

## Anatomy of a player everyone can use

::: annotated A video player
<VideoPlayer />

1. Starts when asked: No autoplay with sound. If sound lasts over 3 seconds, it needs a stop button.[^audio]
2. Captions: Speech, who’s talking, and sounds that matter
3. Audio description: A track that says what’s on screen
4. Transcript: For people who’d rather read, and for search
:::

## What each kind needs

| Kind | Captions | Audio description | Transcript | Pause |
| --- | --- | --- | --- | --- |
| Video with sound | :check[Yes][^cap] | If the picture shows something nobody says[^ad] | Good to have | :check[Yes] |
| Video without sound | Not needed | Or a text version | Or a text version | :check[Yes] |
| Audio, podcasts | Not needed | Not needed | :check[Yes] | :check[Yes] |
| Looping animation | Not needed | Not needed | Describe it in text | If it runs over 5 seconds[^pause] |
| Interface motion | Not needed | Not needed | Not needed | Follow reduced motion |

## Motion, frame by frame

A side panel opens. The same moment, for two people.

<MotionFrames />

## When people ask for less motion

Some people get dizzy or sick from movement, and tell their device so.[^anim]

::: do
<PanelMotion />

Swap sliding and zooming for a fade, or no movement at all.
:::
::: dont
<PanelMotion slides />

Move large areas, or tie movement to scrolling.
:::

```css
@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: opacity 150ms;
    transform: none;
  }
}
```

## Give motion a reason

Three good ones. If yours isn’t here, leave it still.

::: cards 3 tiles
### Show where something went {layout-panel-left}
A panel slides in from the edge it lives on.

### Show something is working {loader-circle}
A spinner or progress bar.

### Show what changed {sparkles}
A new row fades in.
:::

## Make it work for everyone

::: everyone
- {keyboard} Work the player without a mouse | Play, volume, captions and full screen[^keyboard]
- {volume-2} Name every button | “Turn on captions”, not “CC”[^name]
- {eye} Say what you’re pointing at | “The blue line shows visits”, not “as you can see here”
- {timer} Talk slowly, and leave gaps | Captions keep up, and there’s room to describe what’s on screen
:::

## Before you ship

::: checklist Multimedia and animation checklist
- [ ] Captions are checked by a person
- [ ] Nothing plays sound by itself
- [ ] Anything moving over 5 seconds can be paused
- [ ] Reduced motion is respected
- [ ] Nothing flashes
- [ ] There’s a transcript, linked beside the player
:::

## Sources

::: related aside
- [Flashing](/guidelines/flashing)
- [Text in graphics](/guidelines/text-graphics)
- [Photosensitivity analysis](app:/tools/photosensitivity) {guidelines/flashing}: Check a video for flashes.
- [Accessibility](/accessibility)
:::

[^cap]: W3C, WCAG 2.2, "Understanding 1.2.2: Captions (Prerecorded)".
  https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded
  {accessed 2026-12-29}
[^ad]: W3C, WCAG 2.2, "Understanding 1.2.5: Audio Description (Prerecorded)".
  https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded
  {accessed 2026-12-29}
[^audio]: W3C, WCAG 2.2, "Understanding 1.4.2: Audio Control".
  https://www.w3.org/WAI/WCAG22/Understanding/audio-control
  {accessed 2026-12-29}
[^pause]: W3C, WCAG 2.2, "Understanding 2.2.2: Pause, Stop, Hide".
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
  {accessed 2026-12-29}
[^anim]: W3C, WCAG 2.2, "Understanding 2.3.3: Animation from Interactions".
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
  {accessed 2026-12-29}
[^keyboard]: W3C, "Understanding SC 2.1.1: Keyboard".
  https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
  {accessed 2026-12-30}
[^name]: W3C, "Understanding SC 4.1.2: Name, Role, Value".
  https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
  {accessed 2026-12-30}
