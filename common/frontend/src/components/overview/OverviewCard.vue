<template>
  <OverviewLink :page="page" class="overview-card">
    <SpotArt :name="page.spot" size="md" />
    <span class="min-w-0">
      <span class="overview-card-title">{{ page.title }}</span>
      <span class="overview-card-body">{{ page.body }}</span>
    </span>
  </OverviewLink>
</template>

<script setup>
import { SpotArt } from '../ui';
import OverviewLink from './OverviewLink.vue';

/** A page with its illustration and a sentence, for sections with six pages or fewer: { title, body, spot } and where it goes (OverviewLink) */
defineProps({
  page: { type: Object, required: true },
});
</script>

<style scoped>
.overview-card {
  @apply flex items-center gap-4 w-full h-full rounded-card border border-line bg-surface-raised p-4 shadow-control transition-all hover:border-line-strong hover:shadow-raised;
}
.overview-card-title {
  @apply block text-base font-semibold text-ink-strong;
}
.overview-card-body {
  @apply block text-sm text-ink-muted;
}
</style>
