<template>
  <DocDemo :label="`A form with ${ask.length > 1 ? `${ask.length} upload buttons, one for each thing` : 'one upload button for everything'}: ${ask.join(', ')}.`">
    <div class="card md-example"><div v-for="name in ask" :key="name"><strong>{{ name }}</strong><UiButton size="sm">{{ ask.length > 1 ? 'Choose file' : 'Choose files' }}</UiButton></div></div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** What a form asks people to upload, with a button for each */
defineProps({ ask: { type: Array, required: true } });
</script>

<style scoped>
.card { display: grid; gap: 10px; width: 230px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.card > div { display: grid; justify-items: start; gap: 4px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
</style>
