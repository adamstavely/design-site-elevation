<template>
  <PictureWindow title="Visitor badge form" description="A design in review: the uploaded form with a comment pinned to it, the reviewer’s note, two versions, and its progress from draft to in review to approved.">
    <template #status><UiPill tone="warning">In review</UiPill></template>
    <div class="review">
      <div class="design">
        <span class="pin"><AppIcon name="message-square" class="text-xs" /></span>
        <div class="grid max-w-52 gap-3">
          <strong class="text-md font-semibold">Get a visitor badge</strong>
          <PictureField label="Full name" />
          <PictureField label="Visit date" />
          <span><UiButton size="sm" variant="primary">Request badge</UiButton></span>
        </div>
        <p class="file"><AppIcon name="image" class="text-md" />badge-form.png<PictureMark :number="1" /></p>
      </div>
      <div class="grid content-start gap-3">
        <div class="note">
          <p class="flex items-center justify-between"><strong class="font-semibold">Reviewer</strong><PictureMark :number="2" /></p>
          <p class="mt-1 text-ink-secondary">Say which building the visit is for.</p>
        </div>
        <div class="text-sm">
          <p class="mb-1.5 text-ink-muted">Versions</p>
          <p class="version version-on"><span class="flex-1">Version 2</span>Now<PictureMark :number="3" /></p>
          <p class="version"><span class="flex-1">Version 1</span>Monday</p>
        </div>
      </div>
    </div>
    <div class="stages">
      <span class="stage"><AppIcon name="circle-check" class="text-md" />Draft</span><i class="line line-done" />
      <span class="stage"><AppIcon name="circle-dot" class="text-md" />In review</span><i class="line" />
      <span class="stage stage-next"><AppIcon name="circle" class="text-md" />Approved</span><PictureMark :number="4" />
    </div>
  </PictureWindow>
</template>

<script setup>
import { UiButton, UiPill } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';
import PictureField from './PictureField.vue';

/** Review's picture */
</script>

<style scoped>
.review {
  @apply grid gap-5;
}
.design {
  @apply relative p-4 rounded-tile border border-line bg-surface-sunken;
}
.pin {
  @apply absolute right-3.5 top-3.5 grid place-items-center w-6 h-6 rounded-pill rounded-bl-mark border-2 border-accent bg-surface-raised text-accent-text;
}
.file {
  @apply flex items-center gap-2 mt-3.5 text-sm text-ink-muted;
}
.note {
  @apply p-3 rounded-card border border-line text-sm shadow-control;
}
.version {
  @apply flex items-center gap-2 px-2.5 py-1.5 rounded-control;
}
.version-on {
  @apply bg-accent-subtle font-semibold text-accent-text;
}
.stages {
  @apply flex flex-wrap items-center gap-2.5 mt-5 text-sm font-semibold;
}
.stage {
  @apply flex items-center gap-2;
}
.stage-next {
  @apply text-ink-muted;
}
.line {
  @apply hidden flex-1 h-0.5 bg-line-strong;
}
.line-done {
  @apply bg-action;
}
@container window (min-width: 30rem) {
  .review {
    grid-template-columns: minmax(0, 1fr) 13rem;
  }
  .line {
    @apply block;
  }
}
</style>
