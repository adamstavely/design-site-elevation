<template>
  <div class="checker-side min-w-0">
    <section class="panel" :aria-labelledby="headingId">
      <div class="grid gap-3 p-5 border-b border-line">
        <div class="flex items-center justify-between gap-3">
          <h2 class="text-lg font-semibold tracking-tight text-ink-strong">{{ scored ? `Grade ${level.grade}` : 'Reading level' }}</h2>
          <UiPill :tone="status.tone">{{ status.text }}</UiPill>
        </div>
        <UiMeter v-if="scored" :value="level.grade" :max="MAX_GRADE" :tone="onTarget ? 'success' : 'warning'" size="lg" :marker="TARGET_GRADE" label="Reading level" :value-text="`Grade ${level.grade}. Aim for grade ${TARGET_GRADE} or lower.`" />
        <p class="text-sm text-ink-secondary">{{ scored ? `Aim for grade ${TARGET_GRADE} or lower. Your sentences average ${level.sentenceLength} words.` : 'Short text can’t be scored fairly. The wording checks still work.' }}</p>
      </div>

      <div class="grid content-start flex-1 gap-3 p-5 text-base text-ink-secondary">
        <div class="flex flex-wrap items-center justify-between gap-2 min-h-8">
          <p class="text-sm">{{ issue ? `${index + 1} of ${total} to change` : 'Wording' }}</p>
          <UiButton v-if="ignored" variant="ghost" icon="eye" @click="$emit('restore')">Show {{ ignored }} ignored</UiButton>
        </div>
        <h2 :id="headingId" ref="heading" tabindex="-1" class="text-md font-semibold tracking-tight text-ink-strong focus:outline-none">{{ title }}</h2>

        <template v-if="issue">
          <p class="text-md text-ink break-words line-clamp-3">“{{ issue.quote }}”</p>
          <p>{{ issue.why }}</p>
          <div class="flex flex-wrap gap-2">
            <UiButton v-if="issue.fix" icon="check" @click="act('fix')">Change to “{{ issue.fix }}”</UiButton>
            <UiButton variant="ghost" icon="eye-off" @click="act('ignore')">Ignore</UiButton>
          </div>
          <p class="text-sm">Rule from <UiLink :to="RULE_PAGES[issue.page].to">{{ RULE_PAGES[issue.page].title }}</UiLink></p>
        </template>
        <p v-else-if="empty">Paste a page, an email or an error message to start.</p>
        <template v-else>
          <p>Now check what a tool can’t:</p>
          <ul class="grid gap-1.5 pl-4 list-disc">
            <li>Read it out loud. Does it sound like us?</li>
            <li>Does the tone fit the moment? See <UiLink :to="RULE_PAGES.voice.to">{{ RULE_PAGES.voice.title }}</UiLink>.</li>
            <li>Is every fact right?</li>
          </ul>
        </template>
      </div>

      <div v-if="total > 1" class="flex justify-between gap-2 p-5 border-t border-line">
        <UiButton icon="arrow-left" @click="$emit('step', -1)">Previous</UiButton>
        <UiButton trailing-icon="arrow-right" @click="$emit('step', 1)">Next</UiButton>
      </div>
      <UiAnnounce :text="spoken" />
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, useId } from 'vue';
import { UiAnnounce, UiButton, UiLink, UiMeter, UiPill } from '../ui';
import { MAX_GRADE, MIN_WORDS, RULE_PAGES, TARGET_GRADE } from '../../utils/plainLanguage.js';

/** Beside the text: its reading level, and what to change, one at a time */
const props = defineProps({
  /** What readingLevel() returns */
  level: { type: Object, required: true },
  /** The issue to show, or null when there are none */
  issue: { type: Object, default: null },
  /** Where that issue comes in the text, from 0 */
  index: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  /** There's no text yet */
  empty: { type: Boolean, default: false },
  /** How many are being ignored */
  ignored: { type: Number, default: 0 },
});
const emit = defineEmits(['step', 'fix', 'ignore', 'restore']);

const headingId = useId();
const heading = ref(null);

const scored = computed(() => props.level.grade !== null);
const onTarget = computed(() => scored.value && props.level.grade <= TARGET_GRADE);
const status = computed(() => {
  if (!scored.value) return { tone: 'neutral', text: `Needs ${MIN_WORDS} words` };
  return onTarget.value ? { tone: 'success', text: 'On target' } : { tone: 'warning', text: 'Above target' };
});

const title = computed(() => {
  if (props.issue) return props.issue.title;
  return props.empty ? 'Add some text to check' : 'Nothing to change';
});
const spoken = computed(() => (props.issue ? `${props.index + 1} of ${props.total} to change. ${title.value}: ${props.issue.quote}` : title.value));

/** The next issue takes this one's place. If the button that was pressed has gone, focus moves to its title. */
const act = async (name) => {
  emit(name, props.issue);
  await nextTick();
  await nextTick();
  if (!document.activeElement || document.activeElement === document.body) heading.value?.focus();
};
</script>

<style scoped>
.panel {
  @apply flex flex-col rounded-card border border-line bg-surface-raised shadow-control;
}
/* Beside the text: as tall as the text's card, or one screen, staying in view as a
   long text scrolls. On a short window it scrolls with the page, so Next is never cut off. */
@media (min-width: 1024px) and (min-height: 40rem) {
  .panel {
    @apply sticky;
    top: calc(var(--app-topbar) + 1rem);
    min-height: min(100%, 100vh - var(--app-topbar) - 2rem);
  }
}
/* The shell's boxes hide their overflow, which would stop the panel from staying in
   view. As on pages with a side nav (PageAside), they clip it sideways only here. */
:global(main:has(.checker-side)),
:global(.page-shell > .page-main:has(.checker-side)),
:global(.page-main > :has(.checker-side)) {
  overflow-x: clip;
  min-width: 0;
  overflow-y: visible;
}
</style>
