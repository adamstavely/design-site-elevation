<template>
  <ul class="sizes">
    <li v-for="size in sizes" :key="size.width" class="size" :class="{ 'size-active': size.width <= EXAMPLE.width }">
      <span class="min-w-0"><strong class="font-semibold">{{ size.name }}</strong> <span class="text-ink-secondary">{{ size.width }}px<template v-if="!short"> and up</template></span></span>
      <UiPill :tone="size.width <= EXAMPLE.width ? 'accent' : 'neutral'">{{ size.width <= EXAMPLE.width ? 'Active' : 'Inactive' }}</UiPill>
    </li>
  </ul>
</template>

<script setup>
import { EXAMPLE, SIZES } from '../../data/loupePage.js';
import { UiPill } from '../ui';

/** The screen sizes Loupe lists, and which ones the example window has reached */
defineProps({
  sizes: { type: Array, default: () => SIZES },
  /** Leaves out "and up", for the small panel */
  short: { type: Boolean, default: false },
});
</script>

<style scoped>
.sizes {
  @apply flex flex-col gap-1.5;
}
.size {
  @apply flex items-center justify-between gap-2 rounded-control border border-line bg-surface-raised px-2 py-1 text-xs text-ink;
}
.size-active {
  @apply border-accent-border bg-accent-subtle;
}
</style>
