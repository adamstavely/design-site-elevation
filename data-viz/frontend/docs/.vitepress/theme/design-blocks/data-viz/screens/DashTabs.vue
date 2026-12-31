<template>
  <span class="tabs"><span v-for="(tab, index) in tabs" :key="tab" class="tab" :class="{ 'tab-on': index === 0 }">{{ tab }}</span><UiNumber v-if="pin" size="sm">{{ pin }}</UiNumber></span>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** Drawn tabs, with the first one open */
defineProps({
  tabs: { type: Array, required: true },
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.tabs {
  @apply flex flex-wrap items-center gap-1 text-xs;
}
.tab {
  @apply rounded-control px-2.5 py-1 text-ink-secondary;
}
.tab-on {
  @apply bg-accent-subtle font-semibold text-accent-text;
}
</style>
