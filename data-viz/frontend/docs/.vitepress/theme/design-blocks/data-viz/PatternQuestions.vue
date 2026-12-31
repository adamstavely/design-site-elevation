<template>
  <UiPanel flush>
    <UiDisclosure v-for="(group, index) in PATTERN_GROUPS" :id="group.id" :key="group.id" :title="group.question" :meta="`${group.patterns.length} patterns`" :open="index < 2" flush>
      <template #lead><UiNumber size="sm">{{ index + 1 }}</UiNumber></template>
      <template #preview><span class="preview" aria-hidden="true"><PatternIcon v-for="pattern in group.patterns.slice(0, 5)" :key="pattern.drawing" :name="pattern.drawing" size="sm" /></span></template>
      <div class="answers">
        <template v-if="group.scale">
          <p class="ends"><span>{{ group.scale.more }}</span><span>{{ group.scale.less }}</span></p>
          <div class="scale" aria-hidden="true"></div>
        </template>
        <ul class="patterns" :class="group.patterns.length === 6 ? 'patterns-six' : 'patterns-five'">
          <li v-for="pattern in group.patterns" :key="pattern.drawing" class="min-w-0">
            <div class="pattern-picture"><PatternIcon :name="pattern.drawing" size="lg" /></div>
            <h3 class="pattern-name">{{ pattern.name }}</h3>
            <p class="pattern-body">{{ pattern.body }}</p>
          </li>
        </ul>
      </div>
      <p v-if="group.tip" class="tip"><AppIcon name="lightbulb" class="tip-icon" /><span><strong class="font-semibold text-ink-strong">{{ group.tip.title }}</strong> <GuideText :text="group.tip.body" /></span></p>
    </UiDisclosure>
  </UiPanel>
</template>

<script setup>
import { PATTERN_GROUPS } from './data/dashboardPatterns.js';
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import UiDisclosure from '../../../../../src/components/ui/UiDisclosure.vue';
import UiNumber from '../../../../../src/components/ui/UiNumber.vue';
import UiPanel from '../../../../../src/components/ui/UiPanel.vue';
import GuideText from './parts/GuideText.vue';
import PatternIcon from './parts/PatternIcon.vue';
import { useGuideHash } from './parts/useGuideHash.js';

/** The eight questions behind a dashboard. Each opens to show the patterns that answer it, and so does a link to it, like #structure. */
useGuideHash(
  PATTERN_GROUPS.map(({ id }) => id),
  (id) => (document.getElementById(id).open = true),
  (id) => document.querySelector(`#${id} > summary`),
);
</script>

<style scoped>
.preview {
  @apply hidden sm:flex shrink-0 gap-1;
}
details[open] .preview {
  @apply hidden;
}
.answers {
  @apply px-5 pt-4 pb-5;
}
.ends {
  @apply flex justify-between mb-2 text-xs text-ink-secondary;
}
.scale {
  @apply h-1 mb-4 rounded-pill bg-gradient-to-r from-chart-1 to-accent-subtle;
}
.patterns {
  @apply grid grid-cols-2 gap-x-2.5 gap-y-4 sm:grid-cols-3;
}
.patterns-five {
  @apply lg:grid-cols-5;
}
.patterns-six {
  @apply lg:grid-cols-6;
}
.pattern-picture {
  @apply grid place-items-center rounded-tile border border-line bg-surface-sunken py-2.5;
}
.pattern-name {
  @apply mt-2 text-sm font-semibold text-ink-strong;
}
.pattern-body {
  @apply mt-0.5 text-xs text-ink-secondary;
}
.tip {
  @apply flex items-start gap-2.5 border-t border-line bg-surface-sunken px-5 py-3.5 text-base;
}
.tip-icon {
  @apply mt-0.5 shrink-0 text-base text-ink-strong;
}
</style>
