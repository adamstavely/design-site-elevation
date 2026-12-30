<template>
  <DocDemo :label="face ? 'A smiling face called Maya, with “Maya is typing…” under the name.' : 'The AI icon in the AI color, beside the name Travel helper and the label AI assistant.'">
    <div class="who">
      <span class="mark" :class="{ face }"><AppIcon :name="face ? 'smile' : 'sparkles'" /></span>
      <div><p class="name">{{ face ? 'Maya' : 'Travel helper' }}</p><p v-if="face" class="typing">Maya is typing…</p><p v-else><span class="md-badge md-badge--neutral">AI assistant</span></p></div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** How an assistant shows itself: with the AI mark, or (don't) with a face */
defineProps({ face: { type: Boolean, default: false } });
</script>

<style scoped>
.who { display: flex; align-items: center; gap: 14px; text-align: left; }
.mark { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: var(--tc-tone-violet-bg); color: var(--tc-tone-violet-fg); }
.mark .app-icon { font-size: 26px; }
.face { background: var(--tc-status-warning-bg); color: var(--tc-status-warning-fg); }
.name { font-weight: 600; color: var(--tc-text-strong); }
.typing { font-size: 13px; color: var(--tc-text-secondary); }
</style>
