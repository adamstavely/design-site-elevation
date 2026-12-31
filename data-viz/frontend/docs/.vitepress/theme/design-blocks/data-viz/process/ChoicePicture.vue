<template>
  <ul v-if="choice === 'data'" class="card grid gap-1.5">
    <li v-for="[name, kept] in KEPT" :key="name" class="flex items-center gap-2" :class="{ 'text-ink-secondary': !kept }"><AppIcon :name="kept ? 'check' : 'x'" class="text-base" :class="{ 'text-success': kept }" />{{ name }}</li>
  </ul>

  <div v-else-if="choice === 'structure'" class="grid gap-2">
    <p class="card level level-first"><strong class="font-semibold">All offices</strong><span class="text-ink-secondary">The answer</span></p>
    <AppIcon name="arrow-down" class="justify-self-center text-base text-accent-text" />
    <p class="card level"><strong class="font-semibold">One office</strong><span class="text-ink-secondary">The reason</span></p>
  </div>

  <div v-else-if="choice === 'visuals'" class="grid gap-2">
    <DashNumber label="Days to decide" value="9" change="2 more than May" up />
    <DashPart title="Days, by office"><DashBars /></DashPart>
  </div>

  <div v-else-if="choice === 'layout'" class="grid gap-2">
    <div class="grid grid-cols-2 gap-2"><DashBox label="Waiting" first /><DashBox label="Days to decide" first /></div>
    <DashBox label="Days, by office" size="lg" />
    <DashBox label="All permits" size="sm" />
  </div>

  <div v-else-if="choice === 'space'" class="flex items-end justify-center gap-4">
    <DashDevice kind="laptop" class="max-w-44"><div class="grid grid-cols-2 gap-1.5"><DashBox first size="xs" /><DashBox first size="xs" /><DashBox /><DashBox /></div></DashDevice>
    <DashDevice class="max-w-28"><div class="grid grid-cols-2 gap-1.5"><DashBox first size="xs" /><DashBox first size="xs" /><DashBox size="sm" class="col-span-2" /><DashBox size="sm" class="col-span-2" /></div></DashDevice>
  </div>

  <div v-else class="grid gap-2.5">
    <p class="card level"><strong class="font-semibold">Permits this month</strong><DashMenu /></p>
    <p class="text-xs text-ink-secondary">Screen reader: “Showing Harbor, 22 permits”</p>
  </div>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import DashBars from '../screens/DashBars.vue';
import DashBox from '../screens/DashBox.vue';
import DashDevice from '../screens/DashDevice.vue';
import DashMenu from '../screens/DashMenu.vue';
import DashNumber from '../screens/DashNumber.vue';
import DashPart from '../screens/DashPart.vue';

/** What one of the six choices looks like on Maya's dashboard. `choice` is its id in data/dashboardProcess.js. */
defineProps({
  choice: { type: String, required: true },
});

const KEPT = [
  ['Permits waiting', true],
  ['Days to decide', true],
  ['Change since last month', true],
  ['Every permit’s history', false],
  ['Fees collected', false],
];
</script>

<style scoped>
.card {
  @apply rounded-tile border border-line-strong bg-surface-raised px-3.5 py-3 text-sm text-ink;
}
.level {
  @apply flex items-center justify-between gap-3;
}
.level-first {
  @apply border-accent-border;
}
</style>
