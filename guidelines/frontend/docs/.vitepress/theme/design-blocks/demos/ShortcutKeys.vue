<template>
  <DocDemo :label="single ? 'Pressing D on its own deletes.' : 'Control and K together open search.'">
    <p v-if="single"><kbd>D</kbd> Delete</p>
    <p v-else><kbd>Ctrl</kbd> + <kbd>K</kbd> Search</p>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

defineProps({ single: { type: Boolean, default: false } });
</script>

<style scoped>
p { color: var(--tc-text-secondary); }
kbd { margin: 0 4px; display: inline-block; min-width: 26px; padding: 3px 8px; border: 1px solid var(--tc-border-strong); border-bottom-width: 2px; border-radius: var(--app-radius-md); background: var(--tc-surface-raised); font: 500 12px/16px var(--tc-font-mono); color: var(--tc-text-strong); text-align: center; }
</style>
