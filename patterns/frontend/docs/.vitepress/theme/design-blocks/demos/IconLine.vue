<template>
  <p class="line" :class="tone"><AppIcon :name="icon" /><span><slot /></span><slot name="end" /></p>
</template>

<script setup>
/** A line of text with an icon: a step, a fact or a status */
defineProps({ icon: { type: String, required: true }, tone: { type: String, default: '' } });
</script>

<style scoped>
.line { display: flex; align-items: center; gap: 9px; color: var(--tc-text-secondary); }
.app-icon { flex-shrink: 0; font-size: 16px; }
.success { color: var(--tc-status-success-fg); }
.warning { color: var(--tc-status-warning-fg); }
.danger { color: var(--tc-status-danger-fg); }
.strong { color: var(--tc-text-strong); }
</style>
