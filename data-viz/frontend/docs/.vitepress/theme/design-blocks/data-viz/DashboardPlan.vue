<template>
  <UiPanel flush>
    <div class="head">
      <h3 class="text-md font-semibold text-ink-strong">Dashboard plan</h3>
      <UiButton :icon="status === 'copied' ? 'check' : 'copy'" @click="copy">{{ { idle: 'Copy the plan', copied: 'Copied', failed: 'Couldn’t copy' }[status] }}</UiButton>
    </div>
    <div class="plan">
      <div v-for="part in PLAN" :key="part.id" :class="{ 'sm:col-span-2': part.wide }"><UiInput v-model="answers[part.id]" :label="part.label" :hint="part.hint" /></div>
    </div>
    <UiAnnounce :text="{ idle: '', copied: 'Plan copied', failed: 'Couldn’t copy the plan. Select the answers and copy them instead.' }[status]" />
  </UiPanel>
</template>

<script setup>
import { onBeforeUnmount, reactive, ref } from 'vue';
import { PLAN } from './data/dashboardProcess.js';
import UiAnnounce from '../../../../../src/components/ui/UiAnnounce.vue';
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import UiInput from '../../../../../src/components/ui/UiInput.vue';
import UiPanel from '../../../../../src/components/ui/UiPanel.vue';

/** A one-page dashboard plan, filled in. People can type over it, and copy it as text. Nothing is saved. */
const answers = reactive(Object.fromEntries(PLAN.map(({ id, value }) => [id, value])));

// idle · copied · failed (the browser refused clipboard access); resets after a moment
const status = ref('idle');
let timer;
const copy = async () => {
  try {
    await navigator.clipboard.writeText(['Dashboard plan', ...PLAN.map(({ id, label }) => `${label}\n${answers[id]}`)].join('\n\n'));
    status.value = 'copied';
  } catch {
    status.value = 'failed';
  }
  clearTimeout(timer);
  timer = setTimeout(() => (status.value = 'idle'), 3000);
};
onBeforeUnmount(() => clearTimeout(timer));
</script>

<style scoped>
.head {
  @apply flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-sunken px-5 py-3;
}
.plan {
  @apply grid p-5 sm:grid-cols-2 gap-x-5 gap-y-4;
}
</style>
