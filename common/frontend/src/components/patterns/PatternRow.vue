<template>
  <li class="pattern-row">
    <AppIcon :name="icon" class="text-lg" :class="`pattern-row-${tone}`" />
    <span class="pattern-row-text"><slot /></span>
    <span v-if="note" class="pattern-row-note">{{ note }}</span>
  </li>
</template>

<script setup>
import { AppIcon } from '../ui';

/** One pattern in a short bordered list (a UiPanel or a card with divided rows): an icon, a line about it, and a date at the end */
defineProps({
  icon: { type: String, required: true },
  tone: { type: String, required: true, validator: (v) => ['success', 'accent', 'neutral', 'warning', 'danger'].includes(v) },
  note: { type: String, default: '' },
});
</script>

<style scoped>
.pattern-row {
  @apply flex items-center gap-3.5 px-5 py-3.5 text-ink-secondary;
}
.pattern-row-text {
  @apply flex-1 min-w-0;
}
.pattern-row-note {
  @apply text-sm text-ink-secondary whitespace-nowrap;
}
.pattern-row-success {
  @apply text-success;
}
.pattern-row-accent {
  @apply text-accent-text;
}
.pattern-row-neutral {
  @apply text-ink-muted;
}
.pattern-row-warning {
  @apply text-warning;
}
.pattern-row-danger {
  @apply text-danger;
}
</style>
