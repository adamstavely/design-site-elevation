<template>
  <div v-if="name === 'status-in-words' || name === 'status-by-color'" class="status">
    <p class="flex items-center justify-between gap-2"><strong class="font-semibold">Harbor</strong><UiPill v-if="name === 'status-in-words'" tone="danger">Late</UiPill><span v-else class="dot" /></p>
    <p class="mt-1 text-lg font-semibold">12 days</p>
  </div>

  <DashNumber v-else-if="name === 'number-compared'" label="Waiting" value="48" change="6 fewer than May" class="w-48" />
  <DashNumber v-else-if="name === 'number-alone'" label="Waiting" value="48" class="w-48" />

  <div v-else-if="name === 'answer-first'" class="grid w-52 gap-1.5"><DashBox label="Answer" first size="sm" /><DashBox label="Reason" size="lg" /></div>
  <div v-else-if="name === 'same-weight'" class="grid w-52 grid-cols-3 gap-1.5"><DashBox v-for="n in 6" :key="n" /></div>

  <DashDevice v-else-if="name === 'tablet-less'" class="max-w-72">
    <div class="grid grid-cols-2 gap-2">
      <DashNumber label="Waiting" value="48" change="6 fewer" />
      <DashNumber label="Days to decide" value="9" change="2 more" up />
      <DashPart title="Harbor office is slowest" class="col-span-2"><DashBars /></DashPart>
    </div>
  </DashDevice>
  <DashDevice v-else-if="name === 'tablet-shrunk'" class="max-w-72">
    <div class="grid grid-cols-3 gap-2"><div v-for="n in 12" :key="n" class="tiny"><DashLines :widths="['medium']" /><DashLine small :width="60" :height="24" /></div></div>
  </DashDevice>
</template>

<script setup>
import { UiPill } from '../ui';
import DashBars from './screens/DashBars.vue';
import DashBox from './screens/DashBox.vue';
import DashDevice from './screens/DashDevice.vue';
import DashLine from './screens/DashLine.vue';
import DashLines from './screens/DashLines.vue';
import DashNumber from './screens/DashNumber.vue';
import DashPart from './screens/DashPart.vue';

/** The drawn examples in the dashboard guides' do and don't pairs (`::: do` and `::: dont`), by name */
defineProps({
  name: { type: String, required: true },
});
</script>

<style scoped>
.status {
  @apply w-52 rounded-tile border border-line-strong bg-surface-raised p-3.5 text-sm text-ink;
}
.dot {
  @apply w-3 h-3 rounded-pill bg-danger-solid;
}
.tiny {
  @apply grid gap-1 rounded-mark border border-line p-1.5;
}
</style>
