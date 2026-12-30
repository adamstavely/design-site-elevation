<template>
  <div class="number">
    <p class="number-label">{{ label }}<UiNumber v-if="pin" size="sm" class="-my-1">{{ pin }}</UiNumber></p>
    <p class="number-value">{{ value }}</p>
    <p v-if="change" class="number-change"><AppIcon :name="up ? 'arrow-up' : 'arrow-down'" class="text-xs" />{{ change }}<UiNumber v-if="changePin" size="sm" class="-my-1">{{ changePin }}</UiNumber></p>
    <slot />
  </div>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** One figure on a drawn dashboard, with how it changed */
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  change: { type: String, default: '' },
  up: { type: Boolean, default: false },
  pin: { type: Number, default: 0 },
  changePin: { type: Number, default: 0 },
});
</script>

<style scoped>
.number {
  @apply flex-1 min-w-0 rounded-tile border border-line bg-surface-raised px-3.5 py-2.5 text-ink;
}
.number-label {
  @apply flex items-center gap-2 text-xs text-ink-secondary;
}
.number-value {
  @apply text-xl font-semibold tracking-tight text-ink-strong;
}
.number-change {
  @apply flex items-center gap-1 text-xs text-ink-secondary;
}
</style>
