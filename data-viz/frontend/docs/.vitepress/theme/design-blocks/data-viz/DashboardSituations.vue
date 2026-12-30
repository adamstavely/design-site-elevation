<template>
  <div class="grid gap-4">
    <div v-for="situation in SITUATIONS" :key="situation.id" class="situation">
      <UiGridPanel flush class="picture">
        <figure class="w-full"><div inert><SituationPicture :situation="situation.id" /></div><figcaption class="sr-only">{{ situation.alt }}</figcaption></figure>
      </UiGridPanel>
      <div class="min-w-0 p-5 sm:col-span-5">
        <h3 class="text-md font-semibold text-ink-strong">{{ situation.title }}</h3>
        <p class="fixed-line"><AppIcon name="lock" class="text-base" /><span class="sr-only">What you can’t change: </span>{{ situation.fixed }}</p>
        <CheckLines :items="situation.todo" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { SITUATIONS } from './data/dashboardTradeoffs.js';
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import UiGridPanel from '../../../../../src/components/ui/UiGridPanel.vue';
import CheckLines from './parts/CheckLines.vue';
import SituationPicture from './parts/SituationPicture.vue';

/** Places a dashboard goes: what's fixed there, and what to do about it */
</script>

<style scoped>
.situation {
  @apply grid overflow-hidden rounded-card border border-line bg-surface-raised sm:grid-cols-8;
}
.picture {
  @apply grid items-center sm:col-span-3 border-b border-line sm:border-b-0 sm:border-r;
}
.fixed-line {
  @apply flex items-center gap-1.5 mt-1 mb-3 text-sm text-ink-secondary;
}
</style>
