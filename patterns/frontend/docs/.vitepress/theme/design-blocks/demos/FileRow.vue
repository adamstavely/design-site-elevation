<template>
  <div class="file" :class="{ wrong }">
    <AppIcon :name="wrong ? 'circle-alert' : icon" class="kind" />
    <div class="words"><strong>{{ name }}</strong><p class="note">{{ note }} <slot name="note" /></p><svg v-if="percent" class="bar" viewBox="0 0 100 6" preserveAspectRatio="none"><rect class="rest" width="100" height="6" /><rect class="fill" :width="percent" height="6" /></svg></div>
    <AppIcon v-if="done" name="circle-check" class="done" /><span v-if="action" class="action">{{ action }}</span><slot />
  </div>
</template>

<script setup>
/** One file being uploaded: its name, how it's going, and what you can do with it. The slots hold pins */
defineProps({
  name: { type: String, required: true },
  note: { type: String, required: true },
  icon: { type: String, default: 'file-text' },
  action: { type: String, default: '' },
  /** How far along it is */
  percent: { type: Number, default: 0 },
  done: { type: Boolean, default: false },
  wrong: { type: Boolean, default: false },
});
</script>

<style scoped>
.file { display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.app-icon { flex-shrink: 0; }
.kind { font-size: 20px; color: var(--tc-accent-text); }
.words { flex: 1; min-width: 0; }
strong { font-weight: 600; color: var(--tc-text-strong); overflow-wrap: anywhere; }
.note { font-size: 12px; color: var(--tc-text-secondary); }
.bar { display: block; width: 100%; height: 6px; margin-top: 6px; border-radius: var(--tc-radius-full); }
.rest { fill: var(--tc-fill-default); }
.fill { fill: var(--tc-accent); }
.done { font-size: 18px; color: var(--tc-status-success-fg); }
.action { font-weight: 600; color: var(--app-link); }
.wrong { border-color: var(--tc-status-danger-fg); }
.wrong .kind, .wrong .note { color: var(--tc-status-danger-fg); }
</style>
