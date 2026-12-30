<template>
  <div class="chat-field"><span class="words">{{ text }}</span><slot v-if="!stop" /><UiButton v-if="stop" size="sm"><AppIcon name="square" />Stop</UiButton><span v-else class="send"><AppIcon name="arrow-up" /></span><slot v-if="stop" /></div>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';

/** The box people type in, with a send button, or Stop while the AI is working. The slot holds a pin */
defineProps({ text: { type: String, default: 'Ask about a permit' }, stop: { type: Boolean, default: false } });
</script>

<style scoped>
.chat-field { display: flex; align-items: center; gap: 8px; min-height: 40px; box-sizing: border-box; padding: 5px 5px 5px 12px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; color: var(--tc-text-secondary); }
.words { flex: 1; min-width: 0; }
.send { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 9px; background: var(--app-action); color: var(--app-text-on-action); }
.app-icon { font-size: 15px; }
.chat-field :deep(.ui-button .app-icon) { margin-right: 6px; font-size: 12px; }
</style>
