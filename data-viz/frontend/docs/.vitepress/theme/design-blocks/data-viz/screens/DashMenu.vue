<template>
  <span class="menu"><span class="menu-box">{{ label }}<AppIcon name="chevron-down" class="text-xs" /></span><UiNumber v-if="pin" size="sm">{{ pin }}</UiNumber></span>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** A drawn menu, such as a dashboard's filter */
defineProps({
  label: { type: String, default: 'All offices' },
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.menu {
  @apply inline-flex shrink-0 items-center gap-2 justify-self-start;
}
.menu-box {
  @apply inline-flex items-center gap-1.5 rounded-control border border-line-control bg-surface-raised px-2.5 py-0.5 text-xs text-ink;
}
</style>
