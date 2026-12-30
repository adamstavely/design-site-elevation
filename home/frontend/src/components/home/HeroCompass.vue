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
import './hero-compass.css';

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
