<template>
  <component :is="page.to ? 'router-link' : 'a'" v-bind="page.to ? { to: page.to } : { href: page.href }" class="page-tile">
    <SpotArt :name="page.spot" size="sm" class="page-tile-picture" />
    <span class="page-tile-text">
      <span class="page-tile-title">{{ page.title }}</span>
      <span class="page-tile-body">{{ page.body }}</span>
    </span>
  </component>
</template>

<script setup>
import SpotArt from '../ui/SpotArt.vue';

/** A page to start from: { title, body, spot } and `to` (a page of the app) or `href` */
defineProps({
  page: { type: Object, required: true },
});
</script>

<style scoped>
.page-tile {
  @apply flex items-center gap-3.5 p-4 rounded-card border border-line bg-surface-raised transition-colors;
  @apply hover:border-accent-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.page-tile-picture {
  @apply w-12 h-12;
}
.page-tile-text {
  @apply min-w-0 flex-1;
}
.page-tile-title {
  @apply block text-base font-semibold text-ink-strong;
}
.page-tile-body {
  @apply block text-sm text-ink-secondary;
}
</style>
