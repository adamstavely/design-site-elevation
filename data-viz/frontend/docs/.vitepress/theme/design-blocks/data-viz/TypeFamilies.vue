<template>
  <div class="families">
    <div v-for="family in TYPE_FAMILIES" :key="family.title" class="family">
      <span class="family-icon"><AppIcon :name="family.icon" class="text-lg" /></span>
      <h3 class="text-md font-semibold text-ink-strong">{{ family.title }}</h3>
      <p class="mt-0.5 text-ink-secondary"><GuideText :text="family.body" /></p>
      <ul class="types">
        <li v-for="id in family.types" :key="id" class="min-w-0"><DataVizArt :name="`types/${id}`" /><p class="type-name">{{ name(id) }}</p></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import { DASHBOARD_TYPES, TYPE_FAMILIES } from './data/dashboardTypes.js';
import DataVizArt from './parts/DataVizArt.vue';
import GuideText from './parts/GuideText.vue';

/** The two families of dashboards, with a drawing of each type in them */
const name = (id) => DASHBOARD_TYPES.find((type) => type.id === id).name;
</script>

<style scoped>
.families {
  @apply grid sm:grid-cols-2 gap-4;
}
.family {
  @apply min-w-0 rounded-card border border-line bg-surface-raised p-5;
}
.family-icon {
  @apply inline-grid place-items-center w-9 h-9 mb-3 rounded-tile bg-accent-subtle text-accent-text;
}
.types {
  @apply grid grid-cols-2 gap-x-6 gap-y-3 mt-3.5;
}
.type-name {
  @apply mt-1.5 text-sm font-semibold text-ink-strong;
}
</style>
