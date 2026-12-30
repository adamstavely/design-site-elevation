<template>
  <ol class="notes" :class="{ 'notes-columns': columns, 'notes-flush': flush }">
    <li v-for="(note, index) in notes" :key="note.title" class="note">
      <UiNumber size="sm">{{ index + 1 }}</UiNumber>
      <div class="min-w-0">
        <h3 class="note-title">{{ note.title }}</h3>
        <p class="note-body">{{ note.body }}<UiCite v-if="note.cite" :number="note.cite" /><GuideCite v-if="note.source" :source="note.source" /></p>
        <p v-if="note.here" class="note-here"><strong>Here:</strong> {{ note.here }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup>
import GuideCite from '../data-viz/GuideCite.vue';
import { UiCite, UiNumber } from '../ui';

/** The notes beside an annotated drawing. Each { title, body, here, cite } matches the marker with its number; `here` says how the drawing does it, `cite` is a source's number, or `source` its name in a Markdown guide. */
defineProps({
  notes: { type: Array, required: true },
  /** Two columns, for under a picture */
  columns: { type: Boolean, default: false },
  /** No edges of its own, for inside a card */
  flush: { type: Boolean, default: false },
});
</script>

<style scoped>
.notes {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised;
}
.notes-columns {
  @apply grid sm:grid-cols-2;
}
.notes-columns .note:nth-child(even) {
  @apply sm:border-l;
}
.notes-flush {
  @apply rounded-none border-0;
}
.notes-columns .note-title {
  @apply text-base;
}
/* A line above each row. The first one is hidden by the edge of the box */
.note {
  @apply flex items-start gap-3 -mt-px border-t border-line px-5 py-4;
}
.note-title {
  @apply text-md font-semibold text-ink-strong;
}
.note-body {
  @apply mt-0.5 text-sm leading-relaxed text-ink-secondary;
}
.note-here {
  @apply mt-2 text-sm leading-relaxed text-ink;
}
.note-here strong {
  @apply font-semibold;
}
</style>
