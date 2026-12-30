<template>
  <DocDemo :label="`${figure}: ${text}`">
    <div class="figure md-example"><p class="number">{{ figure }}</p><p>{{ text }}</p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** One large number, and what it counts */
defineProps({ figure: { type: String, required: true }, text: { type: String, required: true } });
</script>

<style scoped>
.figure { width: 230px; max-width: 100%; box-sizing: border-box; padding: 18px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); color: var(--tc-text-secondary); }
.number { font-size: 28px; line-height: 36px; font-weight: 600; letter-spacing: -0.02em; color: var(--tc-text-strong); }
</style>
