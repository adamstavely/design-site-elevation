<template>
  <span class="ui-keys"><template v-for="(key, index) in keys" :key="key"><span v-if="index" class="sr-only"> plus </span><kbd class="ui-key">{{ key }}</kbd></template></span>
</template>

<script setup>
/** Keys to press together, such as Ctrl, Shift and L. For one key in a sentence, give it one. */
defineProps({
  keys: { type: Array, required: true },
});
</script>

<style scoped>
.ui-keys {
  @apply inline-flex flex-wrap items-center gap-1.5 align-middle;
}
.ui-key {
  @apply inline-grid place-items-center min-w-7 h-7 px-2 rounded-control border border-b-2 border-line-strong bg-surface-raised font-code text-xs font-medium text-ink;
}
</style>
