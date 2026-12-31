<template>
  <DocDemo :label="apart ? 'The bottom of a form. Delete permit is red text on the left. Save is a button on the right.' : 'The bottom of a form. Delete and Save are side by side on the right, and look the same.'">
    <p class="foot md-example" :class="{ apart }"><UiButton v-if="!apart" size="sm" variant="primary">Delete</UiButton><span v-else class="delete">Delete permit</span><UiButton size="sm" variant="primary">Save</UiButton></p>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** Where Delete sits next to Save: `apart` and quieter, or side by side */
defineProps({ apart: { type: Boolean, default: false } });
</script>

<style scoped>
.foot { display: flex; align-items: center; justify-content: flex-end; gap: 6px; width: 270px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
.apart { justify-content: space-between; }
.delete { font-weight: 600; color: var(--tc-status-danger-fg); }
</style>
