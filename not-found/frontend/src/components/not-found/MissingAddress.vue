<template>
  <code class="missing-address">{{ address }}</code>
</template>

<script setup>
/** The address that doesn't exist, in the hero's sentence. Long ones wrap. */
defineProps({
  address: { type: String, required: true },
});
</script>

<style scoped>
.missing-address {
  @apply px-1.5 py-0.5 rounded-control border border-line bg-surface-raised font-code text-base text-ink box-decoration-clone;
  overflow-wrap: anywhere;
}
</style>
