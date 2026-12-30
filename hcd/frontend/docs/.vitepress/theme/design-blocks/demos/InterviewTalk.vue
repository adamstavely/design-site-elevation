<template>
  <AppPicture title="P4, minute 12" icon="mic" :label="label">
    <p v-for="[who, words, pin] in talk" :key="words" class="line">
      <span class="md-badge who" :class="who === 'You' ? 'md-badge--accent' : 'md-badge--neutral'">{{ who }}</span>
      <span :class="{ quiet: words === '(waits)' }">{{ words }} <DocPin v-if="pin" :n="pin" /></span>
    </p>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';

const talk = [
  ['You', 'Tell me about the last time you renewed.'],
  ['P4', 'I did it on the bus. It asked for my income for last year.'],
  ['You', 'What happened next?', 1],
  ['P4', 'I guessed.'],
  ['You', '(waits)', 2],
  ['P4', 'Well, I put zero. I thought I could fix it later.', 3],
  ['You', 'You thought you could fix it later?', 4],
  ['P4', 'Yes. Then they stopped my payment.'],
];
const label = `Part of an interview. ${talk.map(([who, words]) => `${who}: ${words}`).join(' ')}`;
</script>

<style scoped>
.line { display: flex; align-items: flex-start; gap: 14px; }
.who { flex: 0 0 60px; justify-content: center; }
.quiet { color: var(--tc-text-secondary); }
</style>
