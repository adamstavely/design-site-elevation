<template>
  <div class="dialog">
    <p class="top"><strong>{{ title }} <slot /></strong><AppIcon name="x" /></p>
    <p class="text">{{ text }}</p>
    <p class="actions"><UiButton v-if="cancel" size="sm">{{ cancel }}</UiButton><UiButton size="sm" :variant="danger ? 'danger' : 'primary'">{{ confirm }}</UiButton></p>
  </div>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';

/** A small box in front of the page, with its buttons. The slot holds a pin */
defineProps({ title: { type: String, required: true }, text: { type: String, default: '' }, confirm: { type: String, required: true }, cancel: { type: String, default: '' }, danger: { type: Boolean, default: false } });
</script>

<style scoped>
.dialog { width: 100%; max-width: 290px; box-sizing: border-box; padding: 16px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; text-align: left; }
.top { display: flex; align-items: center; gap: 10px; color: var(--tc-text-secondary); }
strong { flex: 1; font-size: 14px; font-weight: 600; color: var(--tc-text-strong); }
.text { margin: 4px 0 14px; color: var(--tc-text-secondary); }
.top .app-icon { font-size: 15px; }
.actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
</style>
