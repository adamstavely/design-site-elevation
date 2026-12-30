<template>
  <DocDemo label="A checked video, training-intro.mp4. It flashes from 0:12 to 0:14, marked on its timeline.">
    <div class="check">
      <div class="video"><AppIcon name="play" /></div>
      <div class="result">
        <strong>training-intro.mp4</strong>
        <p class="found"><AppIcon name="triangle-alert" />Flashes from 0:12 to 0:14</p>
        <p>Five flashes in one second. Slow the cuts, or remove them.</p>
        <div class="track"><i></i></div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.check { display: grid; grid-template-columns: 240px minmax(0, 1fr); }
.video { display: grid; place-items: center; min-height: 150px; background: linear-gradient(135deg, light-dark(var(--app-seq-blue-7), var(--app-seq-blue-1)), light-dark(var(--app-seq-blue-5), var(--app-seq-blue-3))); color: var(--app-code-text); }
.video .app-icon { font-size: 34px; }
.result { padding: 20px; color: var(--tc-text-secondary); }
strong { font-size: 16px; color: var(--tc-text-strong); }
.found .app-icon { font-size: 16px; }
.found { display: flex; align-items: center; gap: 6px; margin: 4px 0; font-weight: 600; color: var(--tc-status-danger-fg); }
@media (min-width: 641px) { .result { padding-bottom: 68px; } }
.track { position: relative; height: 8px; margin-top: 16px; border-radius: var(--tc-radius-full); background: var(--tc-fill-strong); }
.track i { position: absolute; left: 28%; width: 7%; height: 8px; border-radius: var(--tc-radius-full); background: var(--tc-status-danger-fg); }
@media (max-width: 640px) { .check { grid-template-columns: 1fr; } }
</style>
