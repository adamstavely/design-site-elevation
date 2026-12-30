<template>
  <p class="line"><span class="dot" :class="{ on }"></span><span><slot /> <span v-if="note" class="note">{{ note }}</span></span><slot name="end" /></p>
</template>

<script setup>
/** One choice out of a few, in a picture. The slot at the end holds a pin */
defineProps({ on: { type: Boolean, default: false }, note: { type: String, default: '' } });
</script>

<style scoped>
.line { display: flex; align-items: flex-start; gap: 9px; font-size: 13px; line-height: 20px; text-align: left; }
.dot { flex-shrink: 0; box-sizing: border-box; width: 16px; height: 16px; margin-top: 2px; border: 1px solid var(--tc-border-control); border-radius: var(--tc-radius-full); background: var(--tc-surface-raised); }
.on { border: 5px solid var(--tc-accent); }
.note { margin-left: 4px; color: var(--tc-text-secondary); }
</style>
