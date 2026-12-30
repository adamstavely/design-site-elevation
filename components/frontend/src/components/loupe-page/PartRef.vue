<template>
  <span class="part-ref"><span class="sr-only"> (part </span><UiNumber size="sm">{{ number }}</UiNumber><span class="sr-only">)</span></span>
</template>

<script setup>
import { UiNumber } from '../ui';

/** A part's number inside a sentence, straight after its name: the same number the picture has */
defineProps({
  number: { type: Number, required: true },
});
</script>

<style scoped>
.part-ref {
  @apply ml-1 inline-flex align-middle;
}
</style>
