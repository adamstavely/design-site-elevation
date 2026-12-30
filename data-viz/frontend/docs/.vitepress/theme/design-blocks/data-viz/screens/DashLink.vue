<template>
  <span class="link"><span class="link-words"><slot /></span><UiNumber v-if="pin" size="sm">{{ pin }}</UiNumber></span>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** A drawn link */
defineProps({
  pin: { type: Number, default: 0 },
});
</script>

<style scoped>
.link {
  @apply inline-flex flex-wrap items-center gap-2;
}
.link-words {
  @apply font-medium text-link underline underline-offset-4;
}
</style>
