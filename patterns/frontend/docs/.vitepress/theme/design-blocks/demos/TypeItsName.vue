<template>
  <DocDemo label="A box in front of the page: Delete the Parks workspace? All 214 permits go too. You can’t undo this. A field says Type Parks to confirm, with Parks typed in it. Buttons: Keep it, Delete workspace.">
    <div class="dialog md-example">
      <strong>Delete the Parks workspace?</strong>
      <p class="text">All 214 permits go too. You can’t undo this.</p>
      <FieldBox label="Type “Parks” to confirm" value="Parks" />
      <p class="actions"><UiButton size="sm">Keep it</UiButton><UiButton size="sm" variant="danger">Delete workspace</UiButton></p>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import FieldBox from './FieldBox.vue';
</script>

<style scoped>
.dialog { width: 300px; max-width: 100%; box-sizing: border-box; padding: 16px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; text-align: left; }
strong { font-size: 14px; font-weight: 600; color: var(--tc-text-strong); }
.text { margin: 4px 0 10px; color: var(--tc-text-secondary); }
.actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 12px; }
</style>
