<template>
  <div class="screen">
    <div v-if="title" class="screen-top">
      <p class="screen-title">{{ title }}<UiNumber v-if="pin" size="sm">{{ pin }}</UiNumber></p>
      <slot name="actions" />
    </div>
    <div class="screen-body"><slot /></div>
  </div>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** A drawn dashboard: its title bar, with the parts under it */
defineProps({
  title: { type: String, default: '' },
  /** The number of the title's note */
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.screen {
  @apply mx-auto w-full max-w-xl overflow-hidden rounded-tile border border-line-strong bg-surface-raised text-sm text-ink shadow-raised;
}
.screen-top {
  @apply flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3;
}
.screen-title {
  @apply flex items-center gap-2 text-base font-semibold text-ink-strong;
}
.screen-body {
  @apply grid gap-2.5 p-4;
}
</style>
