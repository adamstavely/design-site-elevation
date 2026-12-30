<template>
  <ul class="rows">
    <li v-for="row in rows" :key="row.title" class="row">
      <div class="min-w-0 flex-1 basis-48">
        <h3 class="row-title">{{ row.title }}</h3>
        <p class="row-body"><GuideText :text="row.body" /></p>
      </div>
      <UiLink v-if="row.link" :to="row.link.to" arrow>{{ row.link.label }}</UiLink>
      <slot :row="row" />
    </li>
  </ul>
</template>

<script setup>
import { UiLink } from '../ui';
import GuideText from './GuideText.vue';

/** Rows in a card, each { title, body, link: { label, to } }. The slot goes at the end of a row, for a small picture. */
defineProps({
  rows: { type: Array, required: true },
});
</script>

<style scoped>
.rows {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.row {
  @apply flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-3.5;
}
.row-title {
  @apply text-base font-semibold text-ink-strong;
}
.row-body {
  @apply text-sm leading-relaxed text-ink-secondary;
}
</style>
