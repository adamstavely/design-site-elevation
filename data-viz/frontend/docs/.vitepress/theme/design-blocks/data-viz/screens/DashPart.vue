<template>
  <div class="part">
    <p class="part-title">{{ title }}<UiNumber v-if="pin" size="sm" class="-my-1">{{ pin }}</UiNumber></p>
    <slot />
  </div>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** A titled box on a drawn dashboard, with a chart or a list in it */
defineProps({
  title: { type: String, required: true },
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.part {
  @apply min-w-0 rounded-tile border border-line bg-surface-raised px-3.5 py-3 text-ink;
}
.part-title {
  @apply flex flex-wrap items-center gap-x-2 mb-2 text-sm font-semibold text-ink-strong;
}
</style>
