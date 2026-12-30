<template>
  <ol class="choices">
    <li v-for="(choice, index) in choices" :id="`choice-${choice.id}`" :key="choice.id" class="choice" tabindex="-1">
      <div class="words">
        <UiNumber>{{ index + 1 }}</UiNumber>
        <div class="min-w-0">
          <h3 class="text-md font-semibold text-ink-strong">{{ choice.group.name }}</h3>
          <p class="text-sm text-ink-secondary">{{ choice.question }}</p>
          <p class="mt-2.5 text-base text-ink">{{ choice.here }}</p>
          <p class="patterns">
            <span class="flex gap-1" aria-hidden="true"><PatternIcon v-for="pattern in choice.group.patterns.slice(0, 4)" :key="pattern.drawing" :name="pattern.drawing" /></span>
            <UiLink :to="`/data-viz/dashboard-patterns#${choice.group.id}`" arrow>{{ choice.group.patterns.length }} patterns<span class="sr-only"> for {{ choice.group.name }}</span></UiLink>
          </p>
        </div>
      </div>
      <UiGridPanel flush class="picture">
        <figure class="w-full"><div inert><ChoicePicture :choice="choice.id" /></div><figcaption class="sr-only">{{ choice.alt }}</figcaption></figure>
      </UiGridPanel>
    </li>
  </ol>
</template>

<script setup>
import { patternGroup } from '../../data/dashboardPatterns.js';
import { CHOICES } from '../../data/dashboardProcess.js';
import { UiGridPanel, UiLink, UiNumber } from '../ui';
import PatternIcon from './PatternIcon.vue';
import ChoicePicture from './process/ChoicePicture.vue';
import { useGuideHash } from './useGuideHash.js';

/** One dashboard made in six choices: what each choice asks, what was decided, and what it looked like */
const choices = CHOICES.map((choice) => ({ ...choice, group: patternGroup(choice.group) }));

useGuideHash(
  CHOICES.map(({ id }) => `choice-${id}`),
  () => {},
  (id) => document.getElementById(id),
);
</script>

<style scoped>
.choices {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.choice {
  @apply grid sm:grid-cols-9 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 outline-focus;
}
.words {
  @apply flex items-start gap-3 min-w-0 p-5 sm:col-span-5;
}
.patterns {
  @apply flex flex-wrap items-center gap-x-3 gap-y-2 mt-3;
}
.picture {
  @apply grid items-center border-t border-line sm:col-span-4 sm:border-l sm:border-t-0;
}
</style>
