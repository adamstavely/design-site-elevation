<template>
  <DocDemo :label="`Example: ${lines.join(', ')}.`">
    <ul :class="kind"><li v-for="(line, i) in lines" :key="i">{{ line }}</li></ul>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** A few short lines of example text, as links, titles, menu items or plain text */
defineProps({ lines: { type: Array, required: true }, kind: { type: String, default: 'plain' } });
</script>

<style scoped>
ul { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; text-align: left; }
li { margin: 0; }
.link li { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.strong li { font-weight: 600; color: var(--tc-text-strong); }
.item li { padding: 6px 12px; border: 1px solid var(--app-border); border-radius: var(--app-radius-md); background: var(--tc-surface-raised); font-weight: 500; }
</style>
