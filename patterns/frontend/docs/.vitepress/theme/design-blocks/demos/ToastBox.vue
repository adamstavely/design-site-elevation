<template>
  <p class="toast"><AppIcon :name="icon" /><span class="words">{{ text }} <slot /></span><span v-if="action" class="action">{{ action }}</span><AppIcon name="x" /></p>
</template>

<script setup>
/** A short message at the edge of the screen. The slot holds a pin */
defineProps({ text: { type: String, required: true }, action: { type: String, default: '' }, icon: { type: String, default: 'circle-check' } });
</script>

<style scoped>
.toast { display: flex; align-items: center; gap: 10px; width: 100%; max-width: 320px; box-sizing: border-box; padding: 10px 14px; border-radius: var(--app-radius-lg); background: var(--app-action); font-size: 13px; text-align: left; color: var(--app-text-on-action); }
.app-icon { flex-shrink: 0; font-size: 16px; }
.words { flex: 1; min-width: 0; }
.toast :deep(.md-pin) { background: var(--app-text-on-action); color: var(--app-action); }
.action { font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
</style>
