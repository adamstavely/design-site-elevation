<template>
  <DocDemo :label="PICTURES[name].label" plain><div class="vp-raw"><component :is="PICTURES[name].picture" /></div></DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import ChartAnatomy from '../data-viz/parts/ChartAnatomy.vue';
import DashboardAnatomy from '../data-viz/parts/DashboardAnatomy.vue';

/** The numbered pictures in the "Anatomy of a chart" and "Anatomy of a dashboard" sections */
const PICTURES = {
  chart: { picture: ChartAnatomy, label: 'A line chart called Online sign-ups passed phone in March. Online rises from 80 a month in January to 344 in June. Phone falls from 240 to 152. The source and the date it was updated are underneath.' },
  dashboard: { picture: DashboardAnatomy, label: 'A dashboard called Permits this month, with a menu to choose an office. 48 permits are waiting, 6 fewer than May. They take 9 days to decide, 2 more than May. A bar chart called Harbor office is slowest shows Harbor at 12 days, Elm at 8 and Main at 6. Under it are a link to see all 48 permits, and the time it was updated.' },
};
defineProps({ name: { type: String, required: true, validator: (v) => ['chart', 'dashboard'].includes(v) } });
</script>
