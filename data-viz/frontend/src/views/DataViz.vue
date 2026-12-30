<template>
  <OverviewPage
    v-model:doc-link="docLink"
    eyebrow="Design and build"
    title="Data visualization"
    lead="Tools for making charts, maps, timelines and tables, and guidance for choosing charts and planning dashboards."
    spot="foundations/data-viz"
    :find="{ title: 'Find a tool from the dashboard', description: 'Start from the part you’re making.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="The patterns and rules behind a good chart."
  >
    <template #picture><VisitsDashboard /></template>
  </OverviewPage>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import OverviewPage from '../components/overview/OverviewPage.vue';
import VisitsDashboard from '../components/overview/pictures/VisitsDashboard.vue';
import { SECTIONS } from '../data/sections.js';

const route = useRoute();

// /data-viz/<slug> shows that guidance document (public/docs/data-viz) in place of the page
const docLink = ref(null);
watch(
  () => route.path,
  (path) => {
    if (path.startsWith('/data-viz/')) docLink.value = path;
    else if (path === '/data-viz') docLink.value = null;
  },
  { immediate: true },
);

// Each part of the picture, then the pages about it
const parts = [
  ['The whole dashboard', 'Types of dashboards', 'Dashboard patterns', 'Dashboard design process', 'Dashboard design tradeoffs'],
  ['Charts', 'Choosing and designing charts', 'Chart builder'],
  ['Maps', 'Map maker'],
  ['Dates and events', 'Timeline generator'],
  ['Rows and columns', 'Table generator'],
  ['Color', 'Color scale generator'],
];

const pages = [
  { title: 'Chart builder', to: '/tools/chart-builder' },
  { title: 'Map maker', to: '/tools/map-maker' },
  { title: 'Timeline generator', to: '/tools/timeline-generator' },
  { title: 'Table generator', to: '/tools/table-generator' },
  { title: 'Color scale generator', to: '/tools/color-scale' },
  { title: 'Choosing and designing charts', to: '/data-viz/charts' },
  { title: 'Types of dashboards', to: '/data-viz/types-of-dashboards' },
  { title: 'Dashboard patterns', to: '/data-viz/dashboard-patterns' },
  { title: 'Dashboard design process', to: '/data-viz/dashboard-design' },
  { title: 'Dashboard design tradeoffs', to: '/data-viz/dashboard-tradeoffs' },
];

const related = [
  { title: 'Data display patterns', to: '/patterns/data-display', body: 'Tables, lists and cards for records.', spot: 'patterns/pattern-overview' },
  { title: 'Empty and loading states', to: '/guidelines/patterns/empty-loading-states', body: 'What to show before the data arrives.', spot: 'patterns/empty-loading-states' },
  { title: 'Color contrast', to: '/guidelines/color-contrast', body: 'Colors people can tell apart.', spot: 'guidelines/color-contrast' },
  SECTIONS.tools,
];
</script>
