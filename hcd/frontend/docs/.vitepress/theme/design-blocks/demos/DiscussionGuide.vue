<template>
  <AppPicture title="Guide: renewing a benefit" icon="list" label="A discussion guide for an hour. Hello, 5 minutes: who we are, what it’s for, and is it OK to record? Warm up, 5 minutes: tell me a bit about your week. Last time you renewed, 35 minutes: where were you, what did you need, what happened next? Show me, 10 minutes: open it on your phone and do what you’d normally do. Goodbye, 5 minutes: what should I have asked?">
    <div v-for="([minutes, title, text], i) in parts" :key="title" class="part">
      <span class="md-badge md-badge--neutral time">{{ minutes }} min</span>
      <div><p><strong>{{ title }}</strong> <DocPin :n="i + 1" /></p><p class="ask">{{ text }}</p></div>
    </div>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';

const parts = [
  [5, 'Hello', 'Who we are. What it’s for. Is it OK to record?'],
  [5, 'Warm up', 'Tell me a bit about your week'],
  [35, 'Last time you renewed', 'Where were you? What did you need? What happened next?'],
  [10, 'Show me', 'Open it on your phone, and do what you’d normally do'],
  [5, 'Goodbye', 'What should I have asked?'],
];
</script>

<style scoped>
.part { display: flex; align-items: flex-start; gap: 14px; }
.time { flex: 0 0 60px; justify-content: center; }
.ask { font-size: 13px; color: var(--tc-text-secondary); }
</style>
