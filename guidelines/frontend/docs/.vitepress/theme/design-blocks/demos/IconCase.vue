<template>
  <span class="case" role="img" :aria-label="cases[kind]">
    <span inert>
      <UiButton v-if="kind === 'word'" icon="download">Download</UiButton>
      <UiButton v-else-if="kind === 'button'" icon="x" icon-only label="Close" />
      <AppIcon v-else-if="kind === 'status'" name="circle-check" class="done" size="20" />
      <AppIcon v-else name="sparkles" size="20" />
    </span>
  </span>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';

/** An icon at work, small enough for a table cell */
defineProps({ kind: { type: String, required: true } });
const cases = { word: 'A Download button with an icon and a word', button: 'A close button with only an icon', status: 'A green check with no words', decoration: 'A sparkle' };
</script>

<style scoped>
.case, .case > span { display: inline-flex; align-items: center; white-space: nowrap; color: var(--tc-text-secondary); }
.done { color: var(--tc-status-success-fg); }
</style>
