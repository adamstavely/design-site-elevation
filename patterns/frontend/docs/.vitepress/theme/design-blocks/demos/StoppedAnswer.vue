<template>
  <DocDemo label="An answer that was stopped partway: You need a street closure permit. Apply at. Under it: You stopped this answer. Buttons: Carry on, Ask again. Then a box to type in.">
    <div class="chat md-example">
      <ChatBubble><p>You need a <strong>street closure permit</strong>. Apply at</p><p class="quiet">You stopped this answer.</p></ChatBubble>
      <p class="actions"><UiButton size="sm">Carry on</UiButton><UiButton size="sm">Ask again</UiButton></p>
      <ChatField />
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import ChatBubble from './ChatBubble.vue';
import ChatField from './ChatField.vue';
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.chat { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; width: 320px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.chat .quiet { margin-top: 6px; color: var(--tc-text-secondary); }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
