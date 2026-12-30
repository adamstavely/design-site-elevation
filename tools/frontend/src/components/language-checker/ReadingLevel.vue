<template>
  <UiPanel title="Reading level">
    <template #actions><UiPill :tone="status.tone">{{ status.text }}</UiPill></template>
    <div class="grid gap-3">
      <p class="text-2xl font-semibold tracking-tight text-ink-strong">{{ scored ? `Grade ${level.grade}` : 'Not scored yet' }}</p>
      <div v-if="scored" class="grid gap-1.5">
        <UiMeter :value="level.grade" :max="MAX_GRADE" :tone="onTarget ? 'success' : 'warning'" size="lg" :marker="TARGET_GRADE" label="Reading level" :value-text="`Grade ${level.grade}. Aim for grade ${TARGET_GRADE} or lower.`" />
        <p class="grid grid-cols-3 text-xs text-ink-muted" aria-hidden="true"><span>Easier</span><span class="text-center">Grade {{ TARGET_GRADE }}</span><span class="text-right">Harder</span></p>
      </div>
      <p class="text-base text-ink-secondary">{{ note }}</p>
    </div>
  </UiPanel>
</template>

<script setup>
import { computed } from 'vue';
import { UiMeter, UiPanel, UiPill } from '../ui';
import { MAX_GRADE, MIN_WORDS, TARGET_GRADE } from '../../utils/plainLanguage.js';

/** The text's grade against the target. `level` is what readingLevel() returns. */
const props = defineProps({
  level: { type: Object, required: true },
});

const scored = computed(() => props.level.grade !== null);
const onTarget = computed(() => scored.value && props.level.grade <= TARGET_GRADE);
const status = computed(() => {
  if (!scored.value) return { tone: 'neutral', text: `Needs ${MIN_WORDS} words` };
  return onTarget.value ? { tone: 'success', text: 'On target' } : { tone: 'warning', text: 'Above target' };
});
const note = computed(() =>
  scored.value
    ? `Aim for grade ${TARGET_GRADE} or lower. Your sentences average ${props.level.sentenceLength} words. It’s an estimate, so use it as a guide.`
    : 'Short text can’t be scored fairly. The wording checks still work.',
);
</script>
