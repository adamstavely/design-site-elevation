<template>
  <DocDemo label="A part that opens: How it worked this out. Inside, two finished steps: Read the street rules, and Checked May 4 is free.">
    <div class="box md-example"><p class="top"><AppIcon name="chevron-down" /><strong>How it worked this out</strong></p><div class="steps"><IconLine icon="circle-check" tone="success">Read the street rules</IconLine><IconLine icon="circle-check" tone="success">Checked May 4 is free</IconLine></div></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import IconLine from './IconLine.vue';
</script>

<style scoped>
.box { width: 300px; max-width: 100%; box-sizing: border-box; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
.top { display: flex; align-items: center; gap: 8px; padding: 10px 14px; }
.top .app-icon { font-size: 15px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.steps { display: grid; gap: 6px; padding: 10px 14px; border-top: 1px solid var(--app-border); }
</style>
