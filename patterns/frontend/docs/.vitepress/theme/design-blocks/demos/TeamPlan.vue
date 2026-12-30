<template>
  <DocDemo :label="`A plan to agree to: Here’s the plan. OK to start? ${steps.map((step, i) => `${i + 1}. ${step}.`).join(' ')} Buttons: Start, Change the plan.`">
    <div class="plan md-example"><p class="title">Here’s the plan. OK to start?</p><div class="steps"><p v-for="(step, i) in steps" :key="step"><DocPin :n="i + 1" /><span>{{ step }}</span></p></div><p class="actions"><UiButton size="sm" variant="primary">Start</UiButton><UiButton size="sm">Change the plan</UiButton></p></div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';

const steps = ['Rules checker reads the street rules', 'Date finder checks May 4', 'Form filler fills in the form', 'Sender asks you, then sends it'];
</script>

<style scoped>
.plan { display: grid; gap: 12px; max-width: 100%; box-sizing: border-box; padding: 18px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
.title { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.steps { display: grid; gap: 7px; }
.steps p { display: flex; align-items: center; gap: 9px; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
