<template>
  <DashScreen title="City data">
    <div class="flex flex-wrap items-center gap-2">
      <span class="search"><AppIcon name="search" class="text-base" />Find data</span><UiNumber size="sm">1</UiNumber>
      <DashTabs :tabs="['Permits', 'Parks', 'Roads']" :pin="2" class="ml-auto" />
    </div>
    <p class="source"><span>Source: City permit system. Updated June 30, 2026.</span><UiNumber size="sm">3</UiNumber></p>
    <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
      <DashPart v-for="(chart, index) in CHARTS" :key="chart.title" :title="chart.title" :pin="index === 0 ? 4 : 0">
        <DashLine small :values="chart.values" :width="120" :height="34" />
        <DashLink :pin="index === 0 ? 5 : 0" class="mt-1.5 text-xs">Download</DashLink>
      </DashPart>
    </div>
    <DashMore :pin="6" />
  </DashScreen>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashLine from '../screens/DashLine.vue';
import DashLink from '../screens/DashLink.vue';
import DashMore from '../screens/DashMore.vue';
import DashPart from '../screens/DashPart.vue';
import DashScreen from '../screens/DashScreen.vue';
import DashTabs from '../screens/DashTabs.vue';

/** A repository, with its parts numbered */
const CHARTS = [
  { title: 'Waiting', values: [40, 44, 51, 57, 54, 48] },
  { title: 'Decided', values: [49, 52, 50, 55, 57, 61] },
  { title: 'Days', values: [6, 6, 7, 7, 7, 9] },
  { title: 'Fees', values: [30, 34, 33, 40, 44, 47] },
  { title: 'Appeals', values: [5, 4, 6, 5, 3, 4] },
  { title: 'Visits', values: [60, 62, 70, 75, 72, 80] },
];
</script>

<style scoped>
.search {
  @apply inline-flex flex-1 items-center gap-2 rounded-control border border-line-control px-2.5 py-1.5 text-ink-secondary;
}
.source {
  @apply flex items-center gap-2 text-xs text-ink-secondary;
}
</style>
