<template>
  <p class="tip-row"><span class="tip"><slot /></span><UiNumber v-if="pin" size="sm">{{ pin }}</UiNumber></p>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** A drawn detail that appears when people point at something */
defineProps({
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.tip-row {
  @apply flex items-center gap-2 mt-2.5;
}
.tip {
  @apply rounded-control bg-action px-2.5 py-1.5 text-xs text-ink-on-action;
}
</style>
