<template>
  <UiPanel>
    <template #default>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <label :for="id" class="text-md font-semibold tracking-tight text-ink-strong">Your text</label>
        <div class="flex flex-wrap gap-2"><slot name="actions" /></div>
      </div>
      <!-- The marks are drawn on a copy of the text behind the field, which grows with it. The field's own text is see-through. -->
      <div class="editor">
        <div ref="marks" class="editor-text editor-marks" aria-hidden="true"><span v-for="part in parts" :key="part.start" :class="markClass(part.issues)">{{ part.text }}</span>{{ '\u200b' }}</div>
        <textarea
          :id="id"
          class="editor-text editor-field"
          :value="modelValue"
          placeholder="Type or paste your text"
          :aria-describedby="`${id}-note`"
          @input="$emit('update:modelValue', $event.target.value)"
          @click="selectAt($event.target.selectionStart)"
        ></textarea>
      </div>
      <p :id="`${id}-note`" class="flex items-start gap-2 text-sm text-ink-muted"><AppIcon name="lock" class="mt-0.5 shrink-0 text-base" />Checks as you type. Your text stays in this browser. Nothing is sent or saved.</p>
    </template>
  </UiPanel>
</template>

<script setup>
import { computed, ref, useId } from 'vue';
import { AppIcon, UiPanel } from '../ui';
import { markedParts } from '../../utils/plainLanguage.js';

/** The text being checked, with each issue marked in place. Clicking a mark selects its issue. */
const props = defineProps({
  modelValue: { type: String, default: '' },
  issues: { type: Array, required: true },
  /** The id of the issue shown beside the text */
  selected: { type: String, default: null },
});
const emit = defineEmits(['update:modelValue', 'select']);

const id = useId();
const parts = computed(() => markedParts(props.modelValue, props.issues));

const markClass = (issues) => {
  if (issues.some((issue) => issue.id === props.selected)) return 'mark mark-on';
  if (issues.some((issue) => !issue.long)) return 'mark mark-word';
  return issues.length ? 'mark mark-long' : undefined;
};

/** The shortest issue at the caret, so a word inside a long sentence wins */
const selectAt = (caret) => {
  const [issue] = props.issues.filter(({ start, end }) => start <= caret && end >= caret).sort((a, b) => a.end - a.start - (b.end - b.start));
  if (issue) emit('select', issue.id);
};

const marks = ref(null);
/** Scrolls to the marked words if they're out of sight */
defineExpose({ reveal: () => marks.value?.querySelector('.mark-on')?.scrollIntoView?.({ block: 'nearest' }) });
</script>

<style scoped>
.editor {
  @apply grid flex-1 min-h-96 rounded-field border border-line-control bg-surface-control hover:border-line-control-hover;
}
/* Both layers share one cell and the same type, so every letter lines up */
.editor-text {
  @apply block w-full min-w-0 m-0 px-5 py-4 font-ui text-md leading-8 whitespace-pre-wrap break-words;
  grid-area: 1 / 1;
}
.editor-marks {
  @apply text-ink;
}
.editor-field {
  @apply border-0 resize-none overflow-hidden bg-transparent text-transparent rounded-field placeholder:text-ink-muted;
  @apply focus:outline focus:outline-2 focus:outline-offset-0 outline-focus;
  caret-color: var(--tc-text-strong);
}
.mark {
  /* Room for the app's top bar when scrolled to */
  scroll-margin: 6rem;
  text-decoration: underline 2px;
  text-underline-offset: 5px;
}
.mark-word {
  @apply bg-warning-bg;
  text-decoration-color: var(--tc-status-warning-solid);
}
.mark-long {
  text-decoration-style: dotted;
  text-decoration-color: var(--tc-status-warning-solid);
}
.mark-on {
  @apply bg-fill-selected;
  text-decoration-color: var(--tc-accent);
}
/* High contrast shows the field's own text, so its copy would double it */
@media (forced-colors: active) {
  .editor-marks {
    visibility: hidden;
  }
}
</style>
