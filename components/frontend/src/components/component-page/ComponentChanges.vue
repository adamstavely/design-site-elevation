<template>
  <ol class="changes">
    <li v-for="version in versions" :key="version.version" class="change">
      <h3 class="change-version"><span class="sr-only">Version </span>{{ version.version }}</h3>
      <p class="change-text">{{ version.changelog[0].description }}<span v-if="version.changelog.length > 1" class="text-ink-secondary">, and {{ version.changelog.length - 1 }} more</span></p>
      <UiPill :tone="kindOf(version).tone">{{ kindOf(version).label }}</UiPill>
      <time :datetime="version.releasedAt" class="change-date">{{ day(version.releasedAt) }}</time>
    </li>
  </ol>
</template>

<script setup>
import { UiPill } from '../ui';

/** A component's latest versions, newest first, from useComponentChangelog. */
defineProps({
  versions: { type: Array, required: true },
});

const KINDS = {
  added: { label: 'New', tone: 'accent' },
  deprecated: { label: 'Going away', tone: 'warning' },
  removed: { label: 'Removed', tone: 'danger' },
};
const kindOf = (version) => (version.breaking ? { label: 'Needs a change', tone: 'warning' } : (KINDS[version.changelog[0].type] ?? { label: 'Changed', tone: 'neutral' }));

const day = (date) => new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
</script>

<style scoped>
.changes {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.change {
  @apply flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-3.5;
}
.change-version {
  @apply w-10 font-semibold tabular-nums text-ink-strong;
}
.change-text {
  @apply grow basis-52 min-w-0 text-ink;
}
.change-date {
  @apply w-24 text-sm text-right tabular-nums text-ink-secondary;
}
</style>
