<template>
  <AppPicture title="Plan: renewing a benefit" icon="clipboard-list" label="A one-page research plan. We need to decide whether to change the income step. We want to learn what figures people have to hand, and what they do when they’re stuck. How: a usability test, 45 minutes, on their own phone. Who: 8 people who renewed this year, at least 2 who use assistive technology. We’ll record screen and voice, deleted after 90 days. Checked with the clearance officer and privacy office.">
    <dl class="plan">
      <div v-for="([name, text], i) in lines" :key="name"><dt>{{ name }}</dt><dd>{{ text }} <DocPin :n="i + 1" /></dd></div>
    </dl>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';

const lines = [
  ['We need to decide', 'Whether to change the income step'],
  ['We want to learn', 'What figures people have to hand. What they do when they’re stuck'],
  ['How', 'Usability test, 45 minutes, on their own phone'],
  ['Who', '8 people who renewed this year. At least 2 use assistive technology'],
  ['We’ll record', 'Screen and voice. Deleted after 90 days'],
  ['Checked with', 'Clearance officer and privacy office'],
];
</script>

<style scoped>
.plan { display: grid; gap: 14px; margin: 0; }
.plan > div { display: flex; flex-wrap: wrap; gap: 2px 14px; }
dt { flex: 0 0 130px; font-weight: 400; color: var(--tc-text-secondary); }
dd { flex: 1 1 240px; margin: 0; color: var(--tc-text-primary); }
</style>
