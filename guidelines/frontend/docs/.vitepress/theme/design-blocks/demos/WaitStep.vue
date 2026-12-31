<template>
  <DocDemo plain :label="labels[kind]">
    <div class="step">
      <CheckLine v-if="kind === 'instant'" on>Show closed permits</CheckLine>
      <p v-else-if="kind === 'second'" class="button">Saving…</p>
      <svg v-else-if="kind === 'ten'" class="shapes" viewBox="0 0 190 48" preserveAspectRatio="none"><rect width="114" height="12" rx="4" /><rect y="21" width="190" height="9" rx="4" /><rect y="39" width="162" height="9" rx="4" /></svg>
      <template v-else><strong>Checking 214 files</strong><p class="quiet">About 2 minutes left</p><svg class="bar" viewBox="0 0 100 8" preserveAspectRatio="none"><rect class="rest" width="100" height="8" /><rect class="fill" width="40" height="8" /></svg><p class="link">Stop</p></template>
    </div>
  </DocDemo>
</template>

<script setup>
import CheckLine from './CheckLine.vue';
import DocDemo from './DocDemo.vue';

/** What to show for a wait of each length: instant, second, ten or long */
defineProps({ kind: { type: String, required: true } });
const labels = {
  instant: 'A checkbox, Show closed permits, already ticked.',
  second: 'A dimmed button that says Saving…',
  ten: 'Gray shapes where a title and two lines of text will be.',
  long: 'Checking 214 files. About 2 minutes left. A progress bar, less than half full. Link: Stop.',
};
</script>

<style scoped>
.step { padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.button { display: inline-block; padding: 4px 10px; border-radius: var(--app-radius-md); background: var(--app-action); font-weight: 500; color: var(--app-text-on-action); opacity: 0.75; }
.shapes { display: block; width: 100%; height: 48px; fill: var(--tc-border-strong); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.quiet { color: var(--tc-text-secondary); }
.bar { display: block; width: 100%; height: 8px; margin: 8px 0; border-radius: var(--tc-radius-full); }
.rest { fill: var(--tc-fill-default); }
.fill { fill: var(--tc-accent); }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
</style>
