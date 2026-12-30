<template>
  <PictureWindow title="Permits" description="A permits app: a side menu, a page of applications in a sortable table, an email field with an error, an empty state, a saved message, a label for a new feature, and AI checking three permits.">
    <template #status>
      <span class="new"><UiPill tone="accent">New: map view</UiPill><PictureMark :number="7" /></span>
    </template>
    <div class="permits">
      <div>
        <PictureMark :number="1" class="mb-2" />
        <ul class="menu">
          <li class="menu-on">Applications</li>
          <li>Inspections</li>
          <li>Reports</li>
        </ul>
      </div>
      <div class="grid min-w-0 gap-4">
        <p class="flex items-center gap-3"><strong class="page-title">Applications</strong><PictureMark :number="2" /></p>
        <div class="records">
          <p class="record record-head"><span class="record-name">Name<AppIcon name="arrow-down" class="text-xs" /></span><span class="record-status">Status</span><PictureMark :number="3" /></p>
          <p class="record"><span class="record-name">Main Street café</span><span class="record-status"><UiPill tone="success">Approved</UiPill></span></p>
          <p class="record"><span class="record-name">Harbor market</span><span class="record-status"><UiPill tone="warning">Waiting</UiPill></span></p>
        </div>
        <div class="pair">
          <div><PictureField label="Email" value="name@" error="Add the rest of the address" /><PictureMark :number="4" class="mt-2" /></div>
          <div class="empty"><strong class="font-semibold">No inspections yet</strong><p class="text-ink-muted">Book the first one.</p><PictureMark :number="5" class="mt-2" /></div>
        </div>
      </div>
    </div>
    <div class="pair mt-4">
      <p class="saved"><AppIcon name="circle-check" class="text-md" /><span class="flex-1">Application saved</span><PictureMark :number="6" light /></p>
      <p class="checking"><AppIcon name="sparkles" class="text-md" /><span class="flex-1">Checking three permits…</span><PictureMark :number="8" /></p>
    </div>
  </PictureWindow>
</template>

<script setup>
import { UiPill } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';
import PictureField from './PictureField.vue';

/** Patterns' picture */
</script>

<style scoped>
.new {
  @apply flex items-center gap-3 ml-auto;
}
.permits,
.pair {
  @apply grid gap-4;
}
.menu {
  @apply grid content-start gap-1 text-sm text-ink-secondary;
}
.menu li {
  @apply px-2.5 py-1.5 rounded-control;
}
.menu .menu-on {
  @apply bg-accent-subtle font-semibold text-accent-text;
}
.page-title {
  @apply text-lg font-semibold tracking-tight text-ink-strong;
}
.records {
  @apply overflow-hidden rounded-card border border-line divide-y divide-line;
}
.record {
  @apply flex items-center gap-3 px-3.5 py-2;
}
.record-head {
  @apply bg-surface-sunken text-xs text-ink-muted;
}
.record-name {
  @apply flex items-center gap-1 flex-1 min-w-0;
}
.record-status {
  @apply w-20;
}
.record:not(.record-head) {
  @apply pr-12;
}
.empty {
  @apply grid justify-items-center content-start p-3.5 rounded-tile border border-dashed border-line-strong text-center text-sm;
}
.saved,
.checking {
  @apply flex items-center gap-2 px-3.5 py-2.5 rounded-field text-sm;
}
.saved {
  @apply bg-codeblock text-codeblock-ink;
}
.checking {
  @apply border border-line;
}
@container window (min-width: 30rem) {
  .permits {
    @apply gap-5;
    grid-template-columns: 7.375rem minmax(0, 1fr);
  }
  .pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
