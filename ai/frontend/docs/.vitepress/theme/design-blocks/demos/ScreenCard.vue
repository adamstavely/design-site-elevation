<template>
  <div class="card" :class="tone"><slot /></div>
</template>

<script setup>
/** A bordered part of an app's screen. `accent` asks for a decision, `warning` says something went wrong */
defineProps({ tone: { type: String, default: '' } });
</script>

<style scoped>
.card { padding: 14px 16px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.accent { border-color: var(--app-accent-border); background: var(--tc-accent-subtle); }
.warning { border-color: var(--tc-status-warning-border); background: var(--tc-status-warning-bg); }
</style>
