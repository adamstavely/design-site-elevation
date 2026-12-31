<template>
  <p class="more"><AppIcon name="arrow-down" class="text-xs" />More below<UiNumber v-if="pin" size="sm">{{ pin }}</UiNumber></p>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** The bottom of a drawn page that scrolls on */
defineProps({
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.more {
  @apply flex items-center justify-center gap-1.5 -mx-4 -mb-4 border-t border-line bg-surface-sunken py-2 text-xs text-ink-secondary;
}
</style>
