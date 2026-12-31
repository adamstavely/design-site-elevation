<template>
  <div class="empty">
    <span v-if="icon" class="tile"><AppIcon :name="icon" /></span>
    <p class="title">{{ title }} <slot name="title" /></p>
    <p v-if="text" class="text">{{ text }} <slot name="text" /></p>
    <p v-if="action" class="action"><UiButton size="sm" :variant="quiet ? 'secondary' : 'primary'">{{ action }}</UiButton><slot name="action" /></p>
  </div>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';

/** What to say where there's nothing to show. `quiet` is for a button that isn't the main one. The slots hold pins */
defineProps({ title: { type: String, required: true }, icon: { type: String, default: '' }, text: { type: String, default: '' }, action: { type: String, default: '' }, quiet: { type: Boolean, default: false } });
</script>

<style scoped>
.empty { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; font-size: 13px; text-align: center; }
.tile { display: grid; place-items: center; width: 36px; height: 36px; margin-bottom: 8px; border-radius: 9px; background: var(--tc-accent-subtle); color: var(--tc-accent-text); }
.tile .app-icon { font-size: 18px; }
.title { font-weight: 600; color: var(--tc-text-strong); }
.empty .text { margin-top: 2px; color: var(--tc-text-secondary); }
.empty .action { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
</style>
