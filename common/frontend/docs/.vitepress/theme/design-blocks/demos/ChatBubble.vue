<template>
  <div class="row" :class="{ me }"><slot name="before" /><div class="bubble"><slot /></div></div>
</template>

<script setup>
/** One message in a chat. `me` is the person's own */
defineProps({ me: { type: Boolean, default: false } });
</script>

<style scoped>
.row { display: flex; align-items: center; gap: 10px; }
.me { justify-content: flex-end; }
.bubble { max-width: 88%; padding: 12px 16px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); }
.me .bubble { max-width: 78%; padding: 9px 14px; border-color: transparent; background: var(--tc-accent-subtle); }
</style>
