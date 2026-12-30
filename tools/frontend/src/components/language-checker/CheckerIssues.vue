<template>
  <section ref="panel" class="issues" :aria-labelledby="headingId">
    <div class="issues-head">
      <h2 :id="headingId" ref="heading" tabindex="-1" class="issues-title">{{ summary }}</h2>
      <UiButton v-if="ignored" variant="ghost" icon="eye" @click="$emit('restore')">Show {{ ignored }} ignored</UiButton>
    </div>
    <UiAnnounce :text="summary" />

    <p v-if="empty" class="px-5 py-4 text-base text-ink-secondary">Paste a page, an email or an error message to start.</p>
    <div v-else-if="!issues.length" class="grid gap-2 px-5 py-4 text-base text-ink-secondary">
      <h3 class="font-semibold text-ink">Now check what a tool can’t</h3>
      <ul class="grid gap-1.5 pl-4 list-disc">
        <li>Read it out loud. Does it sound like us?</li>
        <li>Does the tone fit the moment? See <UiLink :to="RULE_PAGES.voice.to">{{ RULE_PAGES.voice.title }}</UiLink>.</li>
        <li>Is every fact right?</li>
      </ul>
    </div>

    <ol v-else ref="list">
      <li v-for="(issue, index) in issues" :key="issue.id" class="issue" :class="{ 'issue-on': issue.id === selected }">
        <button type="button" class="issue-head" :data-issue="issue.id" :aria-expanded="issue.id === selected" @click="$emit('update:selected', issue.id === selected ? null : issue.id)">
          <span class="min-w-0 flex-1">
            <span class="block text-base font-medium text-ink-strong">{{ issue.title }}</span>
            <span class="block text-sm text-ink-secondary" :class="{ truncate: issue.id !== selected }">“{{ issue.quote }}”</span>
          </span>
          <AppIcon name="chevron-down" class="issue-chevron" :class="{ 'rotate-180': issue.id === selected }" />
        </button>
        <div v-if="issue.id === selected" class="grid gap-3 px-5 pb-4 text-base text-ink-secondary">
          <p>{{ issue.why }}</p>
          <div class="flex flex-wrap gap-2">
            <UiButton v-if="issue.fix" icon="check" @click="act('fix', issue, index)">Change to “{{ issue.fix }}”</UiButton>
            <UiButton variant="ghost" icon="eye-off" @click="act('ignore', issue, index)">Ignore</UiButton>
          </div>
          <p class="text-sm">Rule from <UiLink :to="RULE_PAGES[issue.page].to">{{ RULE_PAGES[issue.page].title }}</UiLink></p>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { computed, nextTick, ref, useId, watch } from 'vue';
import { AppIcon, UiAnnounce, UiButton, UiLink } from '../ui';
import { focusAfterRemoval } from '../../utils/focusAfterRemoval.js';
import { RULE_PAGES } from '../../utils/plainLanguage.js';

/** What to change, in reading order, one open at a time */
const props = defineProps({
  issues: { type: Array, required: true },
  /** The id of the open issue */
  selected: { type: String, default: null },
  /** There's no text yet */
  empty: { type: Boolean, default: false },
  /** How many rules are being ignored */
  ignored: { type: Number, default: 0 },
});
const emit = defineEmits(['update:selected', 'fix', 'ignore', 'restore']);

const headingId = useId();
const heading = ref(null);
const list = ref(null);

const summary = computed(() => {
  if (props.empty) return 'Add some text to check';
  if (!props.issues.length) return 'Nothing to change';
  return `${props.issues.length} ${props.issues.length === 1 ? 'thing' : 'things'} to change`;
});

/** The button that was pressed goes away, so focus moves to the next issue, or the heading after the last one */
const act = async (name, issue, index) => {
  emit(name, issue);
  await nextTick();
  await focusAfterRemoval(list.value, index, { fallback: heading.value });
};

// Picking a mark in the text opens its issue, which may be off screen
watch(
  () => props.selected,
  async (id) => {
    await nextTick();
    const button = id && list.value && [...list.value.querySelectorAll('[data-issue]')].find((el) => el.dataset.issue === id);
    if (button) button.scrollIntoView?.({ block: 'nearest' });
  },
);
</script>

<style scoped>
.issues {
  @apply rounded-card border border-line bg-surface-raised shadow-control overflow-hidden;
}
.issues-head {
  @apply flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-line;
}
.issues-title {
  @apply text-md font-semibold tracking-tight text-ink-strong focus:outline-none;
}
.issue + .issue {
  @apply border-t border-line-faint;
}
.issue {
  @apply relative;
}
.issue-on::before {
  @apply absolute inset-y-0 left-0 z-10 w-0.5 bg-accent;
  content: '';
}
.issue-head {
  @apply flex items-center w-full gap-3 px-5 py-3 text-left hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 outline-focus;
  outline-offset: -2px;
}
.issue-chevron {
  @apply shrink-0 text-md text-ink-muted transition-transform;
}
</style>
