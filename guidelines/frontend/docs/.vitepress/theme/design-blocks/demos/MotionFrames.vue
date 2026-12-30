<template>
  <DocDemo label="Two rows of four frames. For most people, a side panel slides in from the right. With reduced motion, the same panel fades in where it will stay.">
    <p><strong>Most people: it slides in, so they see where it came from</strong></p>
    <div class="frames"><span v-for="n in 4" :key="n"><i :class="`slide${n}`"></i></span></div>
    <p class="second"><strong>Reduced motion: it fades in, in place</strong></p>
    <div class="frames"><span v-for="n in 4" :key="n"><i :class="`fade${n}`"></i></span></div>
    <p class="ends"><span>Start</span><span>End</span></p>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
p strong { color: var(--tc-text-strong); }
.second { margin-top: 20px; }
.frames { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.frames span { position: relative; height: 92px; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
i { position: absolute; inset: 0 0 0 50%; border-left: 1px solid var(--tc-accent); background: var(--tc-accent-highlight); }
.slide1 { visibility: hidden; }
.slide2 { transform: translateX(64%); }
.slide3 { transform: translateX(20%); }
.fade1 { opacity: 0; }
.fade2 { opacity: 0.35; }
.fade3 { opacity: 0.7; }
.ends { display: flex; justify-content: space-between; margin-top: 10px; font-size: 12px; color: var(--tc-text-secondary); }
@media (max-width: 640px) { .frames { gap: 6px; } .frames span { height: 64px; } }
</style>
