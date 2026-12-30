<template>
  <ul class="index">
    <li v-for="page in sorted" :key="page.title" class="index-item">
      <OverviewLink v-if="page.to || page.href || page.action" :page="page" class="index-link">
        <span class="min-w-0 flex-1">{{ page.title }}</span>
        <AppIcon :name="page.href ? 'external-link' : 'arrow-right'" class="index-icon" />
      </OverviewLink>
      <div v-else class="index-plain">
        {{ page.title }}
        <span class="index-note">{{ page.note }}</span>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { computed } from 'vue';
import OverviewLink from './OverviewLink.vue';

/** Every page in a section, A to Z, names only. An entry with no address shows its `note` instead of a link. */
const props = defineProps({
  pages: { type: Array, required: true },
});

const sorted = computed(() => [...props.pages].sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' })));
</script>

<style scoped>
.index {
  @apply grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7;
}
.index-item {
  @apply border-b border-line;
}
.index-link {
  @apply flex items-center gap-3 w-full py-3 text-base font-medium text-ink transition-colors hover:text-accent-text;
}
.index-icon {
  @apply text-base;
}
.index-plain {
  @apply py-3 text-base font-medium text-ink-secondary;
}
.index-note {
  @apply block text-xs font-normal;
}
</style>
