<template>
  <div class="alert" :class="tone">
    <AppIcon :name="icons[tone]" />
    <div class="words"><strong>{{ title }} <slot name="title" /></strong><p v-if="text">{{ text }} <slot name="text" /></p></div>
    <span v-if="action" class="action">{{ action }}</span>
    <AppIcon v-if="close" name="x" class="close" />
  </div>
</template>

<script setup>
/** A message that stays on the page. The slots hold pins */
defineProps({ tone: { type: String, default: 'info' }, title: { type: String, required: true }, text: { type: String, default: '' }, action: { type: String, default: '' }, close: { type: Boolean, default: false } });
const icons = { info: 'info', success: 'circle-check', warning: 'triangle-alert', danger: 'circle-alert' };
</script>

<style scoped>
.alert { display: flex; align-items: flex-start; gap: 10px; width: 100%; box-sizing: border-box; padding: 11px 14px; border: 1px solid; border-radius: var(--app-radius-lg); font-size: 13px; text-align: left; }
.alert > .app-icon { flex-shrink: 0; margin-top: 2px; font-size: 16px; }
.words { flex: 1; min-width: 0; color: var(--tc-text-primary); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.action { font-weight: 600; color: var(--tc-text-strong); text-decoration: underline; text-underline-offset: 3px; }
.info { border-color: var(--tc-status-info-border); background: var(--tc-status-info-bg); }
.success { border-color: var(--tc-status-success-border); background: var(--tc-status-success-bg); }
.warning { border-color: var(--tc-status-warning-border); background: var(--tc-status-warning-bg); }
.danger { border-color: var(--tc-status-danger-border); background: var(--tc-status-danger-bg); }
.info > .app-icon { color: var(--tc-status-info-fg); }
.success > .app-icon { color: var(--tc-status-success-fg); }
.warning > .app-icon { color: var(--tc-status-warning-fg); }
.danger > .app-icon { color: var(--tc-status-danger-fg); }
.alert > .close { color: var(--tc-text-secondary); }
</style>
