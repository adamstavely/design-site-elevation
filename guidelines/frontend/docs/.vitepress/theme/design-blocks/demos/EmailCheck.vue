<template>
  <DocDemo :label="labels[kind]">
    <div class="mail md-example" :class="kind">
      <template v-if="kind === 'words'"><p>Your permit is approved.</p><p>See it: example.gov/permits</p><p class="quiet">Number 20418</p></template>
      <template v-else>
        <strong>Your permit is approved</strong>
        <p v-if="kind === 'dark'" class="quiet">You can start building.</p>
        <p v-else class="missing">Map of 12 Example St</p>
        <p><UiButton size="sm" variant="primary">See your permit</UiButton></p>
      </template>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** One email, as different people get it: no-pictures, dark or words */
defineProps({ kind: { type: String, required: true } });
const labels = {
  'no-pictures': 'An email with its picture turned off. In its place are the words Map of 12 Example St. The heading and the button are still there.',
  dark: 'The same email in dark mode: light words and a light button on a dark background.',
  words: 'The same email as plain words: Your permit is approved. See it: example.gov/permits. Number 20418.',
};
</script>

<style scoped>
.mail { display: grid; gap: 8px; width: 200px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; color: var(--tc-text-primary); overflow-wrap: anywhere; }
.dark { color-scheme: dark; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.quiet { color: var(--tc-text-secondary); }
.missing { padding: 12px; border: 1px dashed var(--tc-border-control); border-radius: var(--app-radius-md); color: var(--tc-text-secondary); }
</style>
