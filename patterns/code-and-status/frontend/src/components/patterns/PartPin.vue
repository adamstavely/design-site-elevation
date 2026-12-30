<template>
  <UiNumber v-if="number" size="sm">{{ number }}</UiNumber>
</template>

<script setup>
import { UiNumber } from '../ui';

/** The number that ties part of a picture to its note. Nothing when the part has none. */
defineProps({
  number: { type: Number, default: 0 },
});
</script>
