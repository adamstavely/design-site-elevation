<template>
  <ul class="ui-page-list">
    <li v-for="page in pages" :key="page.address">
      <component :is="page.to ? 'router-link' : 'a'" v-bind="page.to ? { to: page.to } : { href: page.href }" class="ui-page-list-link">
        <SpotArt v-if="page.spot" :name="page.spot" size="sm" class="ui-page-list-picture" />
        <span v-else class="ui-page-list-picture"><UiIconTile :name="page.icon || 'file-text'" /></span>
        <span class="ui-page-list-text">
          <span class="ui-page-list-title">{{ page.title }}</span>
          <span v-if="page.body" class="ui-page-list-body">{{ page.body }}</span>
        </span>
        <UiCode class="ui-page-list-address">{{ page.address }}</UiCode>
        <AppIcon name="arrow-right" class="ui-page-list-arrow" />
      </component>
    </li>
  </ul>
</template>

<script setup>
import AppIcon from './AppIcon.vue';
import SpotArt from './SpotArt.vue';
import UiCode from './UiCode.vue';
import UiIconTile from './UiIconTile.vue';

/**
 * A bordered list of pages with their addresses, each { title, address, body?, spot? or icon? } and `to` (a page of the app) or `href`.
 * Styled only by its own classes, because the guidelines site shows it too.
 */
defineProps({
  pages: { type: Array, required: true },
});
</script>

<style scoped>
.ui-page-list {
  @apply p-0 list-none rounded-card border border-line bg-surface-raised divide-y divide-line overflow-hidden;
}
.ui-page-list-link {
  @apply flex items-center gap-3.5 px-4 py-3.5 text-ink transition-colors hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 outline-focus;
}
.ui-page-list-picture {
  @apply flex-none grid place-items-center w-12 h-12;
}
.ui-page-list-text {
  @apply min-w-0 flex-1;
}
.ui-page-list-title {
  @apply block text-base font-semibold text-ink-strong;
}
.ui-page-list-body {
  @apply block text-base text-ink-secondary;
}
/* The arrow and the title are enough on a phone */
.ui-page-list-address {
  @apply hidden md:inline-block;
}
.ui-page-list-arrow {
  @apply text-base text-accent-text;
}
</style>
