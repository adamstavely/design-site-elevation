<template>
  <DocDemo :label="LABELS[name]">
    <div class="vp-raw centered">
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
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import UiPill from '../../../../../src/components/ui/UiPill.vue';
import DashBars from '../data-viz/screens/DashBars.vue';
import DashBox from '../data-viz/screens/DashBox.vue';
import DashDevice from '../data-viz/screens/DashDevice.vue';
import DashLine from '../data-viz/screens/DashLine.vue';
import DashLines from '../data-viz/screens/DashLines.vue';
import DashNumber from '../data-viz/screens/DashNumber.vue';
import DashPart from '../data-viz/screens/DashPart.vue';

/** The drawn examples in the dashboard guides' do and don't pairs (`::: do` and `::: dont`), by name */
const LABELS = {
  'status-in-words': 'Harbor, 12 days, with a red label that says Late.',
  'status-by-color': 'Harbor, 12 days, with a red dot and no words.',
  'number-compared': 'Waiting: 48, 6 fewer than May.',
  'number-alone': 'Waiting: 48.',
  'answer-first': 'A large box for the reason, under a box for the answer.',
  'same-weight': 'Six boxes, all the same size.',
  'tablet-less': 'A tablet with two numbers and one bar chart, big enough to read.',
  'tablet-shrunk': 'A tablet with twelve tiny charts, too small to read.',
};
defineProps({
  name: { type: String, required: true },
});
</script>

<style scoped>
.centered {
  @apply grid justify-items-center text-left;
}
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
