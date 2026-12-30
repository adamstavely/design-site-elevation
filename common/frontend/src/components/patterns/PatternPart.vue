<template>
  <div v-if="part.kind === 'field'" class="field">
    <span class="line"><strong class="label">{{ part.label }}</strong><PartPin :number="part.pins?.label" /></span>
    <span v-if="part.error" class="line error"><AppIcon name="circle-alert" class="text-sm" /><span class="min-w-0">{{ part.error }}</span><PartPin :number="part.pins?.error" /></span>
    <span class="line"><span class="box" :class="{ 'box-error': part.error || part.wrong }">{{ part.value }}</span><PartPin :number="part.pins?.box" /></span>
  </div>

  <p v-else-if="part.kind === 'error'" class="line error"><AppIcon name="circle-alert" class="text-sm" /><span class="min-w-0">{{ part.words }}</span><PartPin :number="part.pin" /></p>

  <p v-else-if="part.kind === 'words'" class="words">{{ part.words }}</p>

  <div v-else-if="part.kind === 'buttons'" class="buttons" :class="{ 'buttons-end': part.end }">
    <span v-for="button in part.items" :key="button.words" class="line">
      <UiButton size="sm" :variant="button.look || 'secondary'" :icon="button.icon" :loading="button.busy">{{ button.words }}</UiButton><PartPin :number="button.pin" />
    </span>
  </div>

  <div v-else-if="part.kind === 'dialog'" class="shade">
    <div class="dialog">
      <PartPin :number="part.pins?.dialog" class="dialog-pin" />
      <div class="dialog-head">
        <span class="line"><strong class="dialog-title">{{ part.title }}</strong><PartPin :number="part.pins?.title" /></span>
        <span class="line ml-auto shrink-0"><AppIcon name="x" class="text-base" /><PartPin :number="part.pins?.close" /></span>
      </div>
      <PatternPart v-for="(inner, index) in part.parts" :key="index" :part="inner" />
    </div>
  </div>

  <div v-else-if="part.kind === 'table'" class="records">
    <p class="line"><strong class="label">{{ part.caption }}</strong><PartPin :number="part.pins?.caption" /></p>
    <div class="sheet">
      <span v-for="(head, index) in part.heads" :key="head" class="head" :class="{ 'head-on': index === part.sorted }">
        {{ head }}<span v-if="index === part.sorted">{{ part.down ? '▼' : '▲' }}</span>
        <template v-if="index === 0"><PartPin :number="part.pins?.sort" /><PartPin :number="part.pins?.button" /></template>
      </span>
      <span v-if="part.none" class="none">{{ part.none }}</span>
      <template v-for="row in part.rows" v-else :key="row[0]"><span v-for="cell in row" :key="cell" class="cell">{{ cell }}</span></template>
    </div>
    <p v-if="part.page" class="line pages"><span>Previous</span><span class="ml-auto">{{ part.page }}</span><PartPin :number="part.pins?.page" /><span class="ml-auto">Next</span></p>
  </div>

  <div v-else-if="part.kind === 'bar'" class="bar">
    <span v-for="item in part.items" :key="item.words" class="bar-item" :class="{ 'on': item.on }">{{ item.words }}<AppIcon v-if="item.more" name="chevron-down" class="text-xs" /></span>
  </div>

  <ul v-else-if="part.kind === 'links'" class="links">
    <li v-for="item in part.items" :key="item.words" class="line link" :class="{ 'on': item.on, 'link-under': item.under }">
      {{ item.words }}<AppIcon v-if="item.more" name="chevron-up" class="text-xs" /><PartPin :number="item.pin" />
    </li>
  </ul>

  <div v-else-if="part.kind === 'menu'" class="line">
    <UiButton size="sm" icon="menu" :icon-only="part.icon" label="Menu">Menu</UiButton><PartPin :number="part.pin" /><PartPin v-if="part.nav" :number="part.nav" class="ml-auto" />
  </div>

  <div v-else-if="part.kind === 'toast'" class="toast" :class="`toast-${part.tone}`">
    <PartPin :number="part.pins?.region" class="dialog-pin" />
    <AppIcon :name="part.tone === 'danger' ? 'circle-alert' : 'circle-check'" class="toast-icon text-base" />
    <span class="min-w-0">{{ part.words }}</span><PartPin :number="part.pins?.words" />
    <span v-if="part.action" class="toast-action">{{ part.action }}</span>
    <span class="line ml-auto shrink-0"><AppIcon name="x" class="text-base" /><PartPin :number="part.pins?.close" /></span>
  </div>
</template>

<script setup>
import { AppIcon, UiButton } from '../ui';
import PartPin from './PartPin.vue';

/**
 * One part of a PatternPicture, by `kind`: field, error, words, buttons, dialog
 * (holds more parts), table, bar and links (a site's menu), menu (its button)
 * or toast. Any part can carry the number of its note.
 */
defineProps({
  part: { type: Object, required: true },
});
</script>

<style scoped>
.line {
  @apply flex items-center gap-2 min-w-0;
}
.field {
  @apply flex flex-col gap-1.5;
}
.label {
  @apply font-semibold;
}
.box {
  @apply flex items-center flex-1 min-w-0 h-8 px-3 rounded-field border border-line-control bg-surface-raised;
}
.box-error {
  @apply border-danger ring-1 ring-inset ring-danger;
}
.error {
  @apply items-start gap-1.5 text-danger;
}
.error > .app-icon {
  @apply mt-0.5;
}
.words {
  @apply text-ink-secondary;
}
.buttons {
  @apply flex flex-wrap items-center gap-2;
}
.buttons-end {
  @apply justify-end;
}
.shade {
  @apply rounded-card bg-fill-strong p-4;
}
.dialog {
  @apply relative flex flex-col gap-3 rounded-card border border-line bg-surface-raised p-4 shadow-raised;
}
.dialog-pin {
  @apply absolute -top-3 -left-3;
}
.dialog-head {
  @apply flex flex-wrap items-start gap-2;
}
.dialog-title {
  @apply text-base font-semibold;
}
.records {
  @apply flex flex-col gap-2.5;
}
.sheet {
  @apply grid grid-cols-2 overflow-hidden rounded-field border border-line;
}
.head {
  @apply flex flex-wrap items-center gap-1.5 px-3 py-1.5 bg-surface-sunken text-xs font-medium text-ink-secondary;
}
.head-on {
  @apply font-semibold text-ink-strong;
}
.cell {
  @apply px-3 py-1.5 border-t border-line;
}
.none {
  @apply col-span-2 px-3 py-3 border-t border-line text-ink-secondary;
}
.pages {
  @apply text-xs text-ink-secondary;
}
.bar {
  @apply flex flex-wrap gap-x-4 gap-y-1;
}
.bar-item {
  @apply inline-flex items-center gap-1 py-1 text-ink-secondary;
}
.links {
  @apply flex flex-col gap-0.5;
}
.link {
  @apply px-2.5 py-1 rounded-control text-ink-secondary;
}
.link-under {
  @apply ml-4;
}
.on {
  @apply font-semibold text-accent-text;
}
.link.on {
  @apply bg-accent-subtle;
}
.bar-item.on {
  @apply border-b-2 border-accent;
}
.toast {
  @apply relative flex items-center gap-2 rounded-tile border bg-surface-raised px-3 py-2.5 shadow-raised;
}
.toast-success {
  @apply border-success-border;
}
.toast-danger {
  @apply border-danger-border;
}
.toast-success .toast-icon {
  @apply text-success;
}
.toast-danger .toast-icon {
  @apply text-danger;
}
.toast-action {
  @apply font-semibold text-link;
}
</style>
