<template>
  <p class="search"><AppIcon name="search" />{{ text }}<AppIcon v-if="clear" name="x" class="clear" /></p>
</template>

<script setup>
/** A search box with something typed in it, in a picture. `clear` adds an × to empty it */
defineProps({ text: { type: String, required: true }, clear: { type: Boolean, default: false } });
</script>

<style scoped>
.search { display: flex; align-items: center; gap: 8px; height: 32px; box-sizing: border-box; padding: 0 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); background: var(--tc-surface-raised); font-size: 13px; }
.app-icon { font-size: 14px; }
.clear { margin-left: auto; }
</style>
