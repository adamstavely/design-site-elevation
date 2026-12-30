<template>
  <DocDemo :label="labels[behind]">
    <div class="photo" :class="behind"><b>Open house</b></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** The same words on the same photo, with nothing, a dark layer or a solid panel behind them */
defineProps({ behind: { type: String, default: 'nothing' } });
const labels = {
  nothing: 'White words straight on a busy photo, hard to read.',
  layer: 'White words on the photo, with a dark layer between them.',
  panel: 'Words on a solid panel, on the photo.',
};
</script>

<style scoped>
/* Stands in for a busy photo: light and dark areas behind the same words */
.photo { position: relative; display: flex; align-items: flex-end; width: 100%; height: 132px; background: repeating-linear-gradient(35deg, var(--app-seq-blue-1) 0 14px, var(--app-seq-blue-5) 14px 30px, var(--app-seq-blue-2) 30px 46px); }
b { position: relative; margin: 12px; font-size: 18px; line-height: 26px; font-weight: 600; color: var(--app-code-text); }
.layer::before { content: ''; position: absolute; inset: 0; background: var(--app-code-bg); opacity: 0.8; }
.panel b { padding: 6px 12px; border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); color: var(--tc-text-strong); }
</style>
