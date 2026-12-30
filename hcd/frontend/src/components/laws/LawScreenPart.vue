<template>
  <div v-if="part.kind === 'group'" class="part-group">
    <div class="part-group-body"><LawScreenPart v-for="(inner, index) in part.parts" :key="index" :part="inner" /></div>
    <UiNumber v-if="part.pin" size="sm">{{ part.pin }}</UiNumber>
  </div>

  <div v-else-if="part.kind === 'row'" class="part-side"><LawScreenPart v-for="(inner, index) in part.parts" :key="index" :part="inner" /></div>

  <ul v-else-if="part.kind === 'tiles'" class="part-tiles" :class="{ 'part-tiles-one': part.items.length === 1 }">
    <li v-for="item in part.items" :key="item.words" class="part-tile" :class="{ 'part-on': item.on }">
      <AppIcon :name="item.icon" class="text-base" /><strong class="part-name">{{ item.words }}</strong>
      <UiNumber v-if="item.pin" size="sm">{{ item.pin }}</UiNumber>
    </li>
  </ul>

  <ul v-else-if="part.kind === 'rows'" class="part-rows">
    <li v-for="item in part.items" :key="item.words" class="part-row" :class="{ 'part-row-on': item.on }">
      <AppIcon v-if="item.icon" :name="item.icon" class="text-base" />
      <span class="part-words"><strong class="part-name">{{ item.words }}</strong><span v-if="item.detail" class="part-detail">{{ item.detail }}</span></span>
      <UiNumber v-if="item.pin" size="sm">{{ item.pin }}</UiNumber>
    </li>
  </ul>

  <div v-else-if="part.kind === 'field'" class="part-field">
    <div class="part-line"><span v-if="!part.bare" class="part-label">{{ part.label }}</span><UiNumber v-if="part.pin && !part.bare" size="sm">{{ part.pin }}</UiNumber></div>
    <span v-if="part.hint" class="part-detail">{{ part.hint }}</span>
    <div class="part-line">
      <span class="part-box" :class="{ 'part-box-error': part.error }"><AppIcon v-if="part.icon" :name="part.icon" class="text-base text-ink-secondary" />{{ part.bare ? part.label : part.value }}</span>
      <UiNumber v-if="part.pin && part.bare" size="sm">{{ part.pin }}</UiNumber>
    </div>
    <span v-if="part.error" class="part-error"><AppIcon name="circle-alert" class="text-sm" />{{ part.error }}</span>
  </div>

  <div v-else-if="part.kind === 'meter'" class="part-field">
    <div class="part-line"><span class="part-name">{{ part.words }}</span><UiNumber v-if="part.pin" size="sm">{{ part.pin }}</UiNumber></div>
    <svg viewBox="0 0 100 3" preserveAspectRatio="none" class="part-meter" aria-hidden="true"><rect width="100" height="3" class="fill-fill-strong" /><rect :width="part.value" height="3" class="fill-accent" /></svg>
  </div>

  <div v-else class="part-line">
    <p v-if="part.kind === 'heading'" class="part-heading">{{ part.words }}</p>
    <p v-else-if="part.kind === 'say'">{{ part.words }}</p>
    <p v-else-if="part.kind === 'link'" class="part-link">{{ part.words }}</p>
    <p v-else-if="part.kind === 'note'" class="part-note" :class="`part-note-${part.tone}`"><AppIcon :name="NOTE_ICONS[part.tone]" class="text-base shrink-0" />{{ part.words }}</p>
    <ul v-else-if="part.kind === 'chips'" class="part-chips"><li v-for="item in part.items" :key="item" class="part-chip" :class="{ 'part-on': item === part.on }">{{ item }}</li></ul>
    <span v-else-if="part.kind === 'buttons'" class="part-chips"><UiButton v-for="(item, index) in part.items" :key="item" size="sm" :variant="part.main && index === 0 ? 'primary' : 'secondary'">{{ item }}</UiButton></span>
    <UiNumber v-if="part.pin" size="sm">{{ part.pin }}</UiNumber>
  </div>
</template>

<script setup>
import { AppIcon, UiButton, UiNumber } from '../ui';

/** One part of an example screen (see data/laws/draw.js), with the number of its note */
defineProps({
  part: { type: Object, required: true },
});

const NOTE_ICONS = { info: 'info', success: 'circle-check', warning: 'triangle-alert', danger: 'circle-alert' };
</script>

<style scoped>
.part-line {
  @apply flex items-center gap-2 min-w-0;
}
.part-heading {
  @apply text-md font-semibold text-ink-strong;
}
.part-name {
  @apply font-semibold text-ink-strong;
}
.part-link {
  @apply font-medium text-link underline underline-offset-4;
}
.part-detail {
  @apply block text-sm text-ink-secondary;
}
.part-tiles {
  @apply grid sm:grid-cols-2 gap-2.5;
}
.part-tiles.part-tiles-one {
  @apply grid-cols-1;
}
.part-tile {
  @apply flex items-center gap-2.5 rounded-field border px-3.5 py-3;
  border-color: var(--tc-border-strong);
}
.part-tile .part-name,
.part-words {
  @apply flex-1 min-w-0;
}
.part-rows {
  @apply rounded-field border border-line divide-y divide-line overflow-hidden;
}
.part-row {
  @apply flex items-center gap-3 px-3.5 py-2.5;
}
.part-row-on {
  @apply bg-accent-subtle ring-1 ring-inset ring-accent-border;
}
.part-field {
  @apply flex flex-col gap-1.5;
}
.part-side {
  @apply flex flex-wrap items-end gap-2;
}
.part-side > .part-field {
  @apply flex-1 min-w-48;
}
.part-side > .part-line {
  @apply min-h-9;
}
.part-label {
  @apply font-medium text-ink-strong;
}
.part-box {
  @apply flex flex-1 items-center gap-2 min-h-9 min-w-0 rounded-field border border-line-control bg-surface-control px-3 py-1;
}
.part-box-error {
  @apply border-danger-solid;
}
.part-error {
  @apply flex items-center gap-1.5 text-sm text-danger;
}
.part-meter {
  @apply block w-full h-2 rounded-pill;
}
.part-group {
  @apply flex items-start gap-2 rounded-field border border-line p-3.5;
}
.part-group-body {
  @apply flex flex-col flex-1 gap-2 min-w-0;
}
.part-note {
  @apply flex flex-1 items-start gap-2 rounded-field border px-3 py-2;
}
.part-note-info {
  @apply border-info-border bg-info-bg text-info;
}
.part-note-success {
  @apply border-success-border bg-success-bg text-success;
}
.part-note-warning {
  @apply border-warning-border bg-warning-bg text-warning;
}
.part-note-danger {
  @apply border-danger-border bg-danger-bg text-danger;
}
.part-chips {
  @apply flex flex-wrap gap-2 min-w-0;
}
.part-chip {
  @apply rounded-control border px-2.5 py-1 text-sm;
  border-color: var(--tc-border-strong);
}
.part-tile.part-on,
.part-chip.part-on {
  @apply bg-accent-subtle;
  border-color: var(--app-accent-border);
}
</style>
