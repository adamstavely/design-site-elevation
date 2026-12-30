<template>
  <DocDemo label="A warning with a triangle icon: 3 invoices are overdue. Pay by Friday to keep your permits. A Review invoices button, and a close button.">
    <div class="message">
      <span class="part"><AppIcon name="triangle-alert" class="kind" /><DocPin n="1" /></span>
      <div class="words">
        <p><strong>3 invoices are overdue</strong> <DocPin n="2" /></p>
        <p>Pay by Friday to keep your permits. <DocPin n="3" /></p>
        <p class="part action"><UiButton size="sm">Review invoices</UiButton><DocPin n="4" /></p>
      </div>
      <span class="part"><DocPin n="5" /><AppIcon name="x" /></span>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.message { display: flex; align-items: flex-start; gap: 14px; max-width: 520px; box-sizing: border-box; margin: 0 auto; padding: 18px; border: 1px solid var(--tc-status-warning-border); border-radius: var(--app-radius-xl); background: var(--tc-status-warning-bg); color: var(--tc-text-primary); }
.words { display: grid; flex: 1; gap: 6px; min-width: 0; }
.words strong { font-weight: 600; color: var(--tc-text-strong); }
.part { display: flex; flex-shrink: 0; align-items: center; gap: 8px; }
.action { margin-top: 6px; }
.part > .app-icon { font-size: 18px; color: var(--tc-text-secondary); }
.part > .kind { color: var(--tc-status-warning-fg); }
@media (max-width: 480px) { .message { gap: 10px; padding: 14px; } .part:not(.action) { flex-direction: column; } }
</style>
