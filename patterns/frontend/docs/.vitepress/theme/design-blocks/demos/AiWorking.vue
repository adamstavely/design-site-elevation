<template>
  <DocDemo :label="labels[kind]">
    <p v-if="kind === 'magic'" class="magic md-example"><AppIcon name="sparkles" />Magic is happening…</p>
    <div v-else class="working md-example">
      <ThinkingDots v-if="kind === 'thinking'" /><ThinkingDots v-else-if="kind === 'checking'" text="Checking the rules" />
      <template v-else-if="kind === 'steps'"><IconLine icon="circle-check" tone="success">Read the rules</IconLine><IconLine icon="loader-circle" tone="strong">Checking the date</IconLine><IconLine icon="circle">Write the answer</IconLine></template>
      <p v-else-if="kind === 'words'">You need a <strong>street closure permit</strong>. Apply at<b></b></p>
      <template v-else><strong>Reading 40 forms</strong><svg class="bar" viewBox="0 0 100 4" preserveAspectRatio="none"><rect class="rest" width="100" height="4" /><rect class="fill" width="45" height="4" /></svg><p class="quiet">18 of 40, about 2 minutes left</p></template>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import IconLine from './IconLine.vue';
import ThinkingDots from './ThinkingDots.vue';

/** A way to show an AI is working: thinking, checking, steps, words, count, or magic (what not to do) */
defineProps({ kind: { type: String, required: true } });
const labels = {
  thinking: 'Three dots, and the word Thinking.',
  checking: 'Three dots, and the words Checking the rules.',
  steps: 'Three steps. Read the rules is done. Checking the date is happening now. Write the answer is still to do.',
  words: 'An answer partway through being written: You need a street closure permit. Apply at',
  count: 'Reading 40 forms, with a bar. 18 of 40, about 2 minutes left.',
  magic: 'A big, bright box of color that says: Magic is happening…',
};
</script>

<style scoped>
.working { display: grid; gap: 10px; width: 230px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong { font-weight: 600; color: var(--tc-text-strong); }
b { display: inline-block; width: 8px; height: 14px; margin-left: 3px; background: var(--tc-accent); vertical-align: -2px; }
.bar { display: block; width: 100%; height: 8px; border-radius: var(--tc-radius-full); }
.rest { fill: var(--tc-fill-default); }
.fill { fill: var(--tc-accent); }
.quiet { color: var(--tc-text-secondary); }
.magic { display: grid; place-content: center; justify-items: center; gap: 4px; width: 230px; max-width: 100%; height: 92px; border-radius: 10px; background: linear-gradient(135deg, var(--tc-tone-violet-border), var(--tc-status-info-border), var(--tc-status-danger-border)); font-size: 13px; font-weight: 600; color: var(--tc-text-strong); }
.magic .app-icon { font-size: 22px; }
</style>
