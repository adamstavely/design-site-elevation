<template>
  <p class="search"><AppIcon name="search" />{{ text }}</p>
</template>

<script setup>
/** A search box with something typed in it, in a picture */
defineProps({ text: { type: String, required: true } });
</script>

<style scoped>
.search { display: flex; align-items: center; gap: 8px; height: 32px; box-sizing: border-box; padding: 0 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); background: var(--tc-surface-raised); font-size: 13px; }
.app-icon { font-size: 14px; }
</style>
