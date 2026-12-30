<template>
  <div class="details">
    <div class="details-head"><strong class="flex-1 text-base font-semibold text-ink-strong">Breadcrumbs</strong><PartPin :number="number" /></div>
    <span class="font-code text-2xs text-ink-secondary">components/breadcrumbs</span>
    <span v-for="link in LINKS" :key="link.title" class="details-link"><AppIcon :name="link.icon" class="text-sm" /><span class="flex-1">View in {{ link.inPanel }}</span><AppIcon name="external-link" class="text-sm" /></span>
  </div>
</template>

<script setup>
import { LINKS } from '../../data/loupePage.js';
import PartPin from '../patterns/PartPin.vue';

/** A drawing of what Loupe shows about a component */
defineProps({
  number: { type: Number, default: 0 },
});
</script>

<style scoped>
.details {
  @apply flex flex-col gap-1 w-56 max-w-full rounded-card border border-line-strong bg-surface-raised px-3.5 py-3 text-xs shadow-overlay;
}
.details-head {
  @apply flex items-center gap-2;
}
.details-link {
  @apply flex items-center gap-1.5 mt-1.5 font-medium text-link;
}
</style>
