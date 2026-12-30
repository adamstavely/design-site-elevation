<template>
  <span class="picture-mark" :class="{ 'picture-mark-light': light }">{{ number }}</span>
</template>

<script setup>
/** The number that ties a part of an overview's picture to the list beside it */
defineProps({
  number: { type: Number, required: true },
  /** On a dark part of the picture */
  light: { type: Boolean, default: false },
});
</script>

<style scoped>
.picture-mark {
  @apply flex-none inline-grid place-items-center w-5.5 h-5.5 rounded-pill bg-action text-xs font-semibold text-ink-on-action;
}
.picture-mark-light {
  background: var(--app-code-text);
  color: var(--app-code-bg);
}
</style>
