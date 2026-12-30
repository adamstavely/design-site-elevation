<template>
  <div class="field">
    <p class="label">{{ label }} <slot /></p>
    <p v-if="help" class="help">{{ help }} <slot name="help" /></p>
    <p v-if="error" class="error"><AppIcon name="circle-alert" /><span>{{ error }}</span><slot name="error" /></p>
    <p class="box" :class="[size, { focused, wrong: error }]">{{ value }}<slot name="end" /></p>
  </div>
</template>

<script setup>
/** A form field as a picture: label, help, error, and the box. `size` is how wide the box is. The slots hold pins */
defineProps({
  label: { type: String, required: true },
  value: { type: String, default: '' },
  help: { type: String, default: '' },
  error: { type: String, default: '' },
  size: { type: String, default: 'full' },
  focused: { type: Boolean, default: false },
});
</script>

<style scoped>
.field { font-size: 13px; text-align: left; }
.label { font-weight: 600; color: var(--tc-text-strong); }
.help { font-size: 12px; color: var(--tc-text-secondary); }
.error { display: flex; align-items: center; gap: 5px; margin-top: 3px; font-weight: 500; color: var(--tc-status-danger-fg); }
.error .app-icon { flex-shrink: 0; font-size: 14px; }
.box { display: flex; align-items: center; box-sizing: border-box; height: 32px; margin-top: 5px; padding: 0 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); background: var(--tc-surface-raised); color: var(--tc-text-primary); }
.medium { width: 180px; max-width: 100%; }
.focused { border: 2px solid var(--tc-accent); }
.wrong { border: 2px solid var(--tc-status-danger-fg); }
</style>
