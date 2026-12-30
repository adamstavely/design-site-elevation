<template>
  <div ref="root" class="types">
    <UiTabs v-model="open" :tabs="DASHBOARD_TYPES.map((type) => ({ value: type.id, label: type.name }))" label="Types of dashboards" attached>
      <UiGridPanel flush>
        <figure>
          <div inert><component :is="SCREENS[type.id]" /></div>
          <figcaption class="sr-only">{{ type.picture }}</figcaption>
        </figure>
      </UiGridPanel>
      <div class="border-t border-line"><NumberedNotes :notes="type.notes" columns flush /></div>
      <div class="border-t border-line"><ThreeFacts :facts="facts" /></div>
    </UiTabs>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { DASHBOARD_TYPES } from './data/dashboardTypes.js';
import NumberedNotes from './parts/NumberedNotes.vue';
import UiGridPanel from '../../../../../src/components/ui/UiGridPanel.vue';
import UiTabs from '../../../../../src/components/ui/UiTabs.vue';
import ThreeFacts from './parts/ThreeFacts.vue';
import AnalyticScreen from './types/AnalyticScreen.vue';
import InfographicScreen from './types/InfographicScreen.vue';
import MagazineScreen from './types/MagazineScreen.vue';
import MiniScreen from './types/MiniScreen.vue';
import RepositoryScreen from './types/RepositoryScreen.vue';
import StaticScreen from './types/StaticScreen.vue';
import { useGuideHash } from './parts/useGuideHash.js';

/** Each type of dashboard in its own tab: a picture, a note for each number on it, and what it's good for. A link to #magazine opens that tab. */
const SCREENS = { static: StaticScreen, magazine: MagazineScreen, infographic: InfographicScreen, mini: MiniScreen, analytic: AnalyticScreen, repository: RepositoryScreen };

const root = ref(null);
const open = ref('analytic');
const type = computed(() => DASHBOARD_TYPES.find(({ id }) => id === open.value));
const facts = computed(() => [
  ['check', 'Use it for', type.value.facts[0]],
  ['users', 'Good for', type.value.facts[1]],
  ['triangle-alert', 'Think about', type.value.facts[2]],
]);

useGuideHash(
  DASHBOARD_TYPES.map(({ id }) => id),
  (id) => (open.value = id),
  () => root.value.querySelector('[aria-selected="true"]'),
);
</script>

<style scoped>
.types {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised;
}
</style>
