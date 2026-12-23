<template>
  <div class="hero-compass">
    <div ref="picture" class="hc-picture"></div>
    <button v-if="canPlay" type="button" class="hc-button" :aria-label="`${playing ? 'Skip' : 'Replay'} the compass animation`" @click="toggle">
      <svg v-if="!playing" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </svg>
      {{ playing ? 'Skip' : 'Replay' }}
    </button>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { DURATION, createHeroCompass, playHeroCompass } from './hero-compass.js';

/**
 * The homepage hero animation. Plays once when the page opens, then rests on
 * the compass. One button skips it, then replays it. People who ask for
 * reduced motion get the finished compass and no button.
 */
const picture = ref(null);
const playing = ref(false);
const canPlay = ref(false);

let show;
let player;

function play() {
  playing.value = true;
  player = playHeroCompass(show, () => {
    playing.value = false;
  });
}
function toggle() {
  if (playing.value) player.skip();
  else play();
}

onMounted(() => {
  show = createHeroCompass(picture.value);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show(DURATION);
    return;
  }
  show(0);
  canPlay.value = true;
  play();
});
onBeforeUnmount(() => player?.stop());
</script>

<style>
/* Not scoped: the drawing is built in JavaScript, so Vue can't tag it */
.hero-compass {
  --hc-paper: light-dark(#f2f6fd, #1a2233); /* the hero's own background, seen through the letter A */
  --hc-white: light-dark(#fff, #2a2a2e);
  --hc-edge: light-dark(#cdd7e6, #4b5568);
  --hc-face: light-dark(#f3f7fe, #22293a);
  --hc-soft: light-dark(#e8f0fd, #2a3958);
  --hc-pale: light-dark(#dce8fb, #2b4166);
  --hc-facet: light-dark(#b9cff4, #3a5888);
  --hc-mid: light-dark(#8fb0e8, #6f93d1);
  --hc-ink: light-dark(#2f5ea8, #cfdffb);
  --hc-onink: light-dark(#fff, #1a2233);
  --hc-line: light-dark(#d5dbe5, #4a4f5a);
  --hc-shadow: light-dark(rgb(80, 125, 205), rgb(120, 160, 230));
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 380px;
}
.hc-picture {
  width: 100%;
  aspect-ratio: 1; /* holds its place before the script runs */
}
.hc-picture svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  will-change: transform; /* its own layer, so the grid behind isn't redrawn */
}
.hc-part,
.hc-side {
  stroke-width: 3;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.hc-side {
  fill: var(--hc-soft);
  stroke: var(--hc-edge);
}
.hc-ticks {
  fill: none;
  stroke: var(--hc-mid);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-dasharray: 0.001 0.03;
}
.hc-line {
  fill: none;
  stroke-linecap: round;
}
.hc-button {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  background: none;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  color: var(--tc-text-secondary, light-dark(#525252, #bdbdc3));
  cursor: pointer;
}
.hc-button:hover {
  color: var(--tc-accent-text, light-dark(#2f5ea8, #9dbcf0));
}
.hc-button:focus-visible {
  outline: 2px solid var(--tc-accent, light-dark(#2f5ea8, #9dbcf0));
  outline-offset: 2px;
}
.hc-button svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
