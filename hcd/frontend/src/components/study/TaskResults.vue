<template>
  <div v-if="results.length" class="grid gap-6">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="min-w-0">
        <h2 id="results-heading" tabindex="-1" class="text-lg font-semibold tracking-tight text-ink-strong break-words scroll-mt-20 focus:outline-none">{{ headline.title }}</h2>
        <p class="mt-1 text-base text-ink-secondary">{{ headline.body }}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <UiButton icon="download" @click="$emit('download')">Download CSV</UiButton>
        <UiButton variant="primary" icon="copy" @click="$emit('copy')">Copy for a report</UiButton>
      </div>
    </div>

    <UiPanel v-for="(result, index) in results" :key="index" :title="result.name" heading-tag="h3">
      <div class="grid gap-8 md:grid-cols-2">
        <div class="grid content-start gap-3">
          <p class="text-base text-ink-secondary"><strong class="figure">{{ result.finished }} of {{ result.people }}</strong> finished on their own<template v-if="result.helped">, {{ result.helped }} more with help</template></p>
          <!-- Drawn at its real size, so the dot stays round: across in percent, up in pixels -->
          <svg class="scale" role="img" :aria-label="`Likely range: ${rangeInWords(result.range)}. Typical is about 8 in 10.`">
            <rect class="fill-fill-strong" x="0" y="8" width="100%" height="6" rx="3" />
            <rect class="range" :x="percent(result.range.low)" y="8" :width="percent(result.range.high - result.range.low)" height="6" rx="3" />
            <line class="typical" :x1="percent(TYPICAL.finished)" :x2="percent(TYPICAL.finished)" y1="0" y2="22" />
            <circle class="point" :cx="percent(result.finished / result.people)" cy="11" r="7" />
            <text class="tick" x="0" y="38">Nobody</text>
            <text class="tick tick-middle" :x="percent(TYPICAL.finished)" y="38">Typical</text>
            <text class="tick tick-end" x="100%" y="38">Everyone</text>
          </svg>
          <p class="text-base text-ink-secondary">If everyone tried it, expect {{ rangeInWords(result.range) }} to finish.</p>
        </div>

        <div class="grid content-start gap-3">
          <p v-if="result.ease" class="text-base text-ink-secondary"><strong class="figure">{{ result.ease.toFixed(1) }}</strong> out of 7 for ease</p>
          <svg v-if="result.ease" class="scale scale-ease" role="img" :aria-label="`Ratings, 1 very difficult to 7 very easy: ${[...result.ratings].sort().join(', ')}.`" :height="24 + tallest * 12">
            <g v-for="rating in 7" :key="rating">
              <circle v-for="dot in count(result, rating)" :key="dot" class="dot" :cx="column(rating)" :cy="tallest * 12 - dot * 12 + 6" r="4.5" />
              <rect class="fill-fill-strong" :x="`${(rating - 1) * (100 / 7) + 0.5}%`" :y="tallest * 12 + 2" width="13.2%" height="2" />
              <text class="tick tick-middle" :x="column(rating)" :y="tallest * 12 + 20">{{ rating }}</text>
            </g>
          </svg>
          <p class="text-base text-ink-secondary">{{ easeInWords(result.ease) }}</p>
        </div>
      </div>
    </UiPanel>
  </div>

  <UiEmptyState v-else title="No results yet" body="Record whether someone finished a task, and their results show here." spot="research/task-success">
    <template #actions><UiButton variant="primary" icon="arrow-left" @click="$emit('record')">Record a task</UiButton></template>
  </UiEmptyState>
</template>

<script setup>
import { computed } from 'vue';
import { UiButton, UiEmptyState, UiPanel } from '../ui';
import { easeInWords, rangeInWords, TYPICAL } from '../../utils/studyMath.js';

/** Each task's results, the one to fix first at the top. `results` are from summarizeTask(), already sorted. */
const props = defineProps({
  results: { type: Array, required: true },
});
defineEmits(['copy', 'download', 'record']);

const headline = computed(() => {
  const [worst] = props.results;
  if (worst.finished === worst.people) return { title: 'Everyone finished every task', body: 'Look at ease next: a task people finish can still be hard work.' };
  return {
    title: `Start with “${worst.name}”`,
    body: worst.finished ? `Only ${worst.finished} of ${worst.people} people finished it on their own.` : `Nobody finished it on their own, out of ${worst.people}.`,
  };
});

const percent = (share) => `${share * 100}%`;
const column = (rating) => `${(rating - 0.5) * (100 / 7)}%`;
const count = ({ ratings }, rating) => ratings.filter((value) => value === rating).length;
/** The most dots in any column, so every task's chart uses the same height */
const tallest = computed(() => Math.max(1, ...props.results.flatMap((result) => [1, 2, 3, 4, 5, 6, 7].map((rating) => count(result, rating)))));
</script>

<style scoped>
.figure {
  @apply text-xl font-semibold tabular-nums text-ink-strong;
}
.scale {
  @apply block w-full overflow-visible;
}
.scale:not(.scale-ease) {
  @apply h-10;
}
.range {
  fill: var(--app-seq-blue-4);
}
.point {
  @apply fill-action stroke-surface-raised;
  stroke-width: 2;
}
.typical {
  @apply stroke-ink-secondary;
  stroke-width: 2;
}
.dot {
  fill: var(--app-seq-blue-6);
}
.tick {
  @apply text-xs fill-ink-secondary;
}
.tick-middle {
  text-anchor: middle;
}
.tick-end {
  text-anchor: end;
}
</style>
